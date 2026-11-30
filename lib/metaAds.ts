// Reads daily spend/leads and the prepaid balance for the Meta ad account.
// Uses META_ADS_ACCESS_TOKEN, or the CAPI system-user token when that user has
// been given the ad account (its token carries ads_management/ads_read).
import { prisma } from './prisma';
import { MONEY_SETTINGS, setSetting, getMoneySettings, dayKey } from './money';
import { sendPushToAll } from './webpush';

const GRAPH = 'https://graph.facebook.com/v21.0';
export const AD_ACCOUNT_ID = process.env.META_AD_ACCOUNT_ID || '1054469927180158';

function token(): string | null {
  return process.env.META_ADS_ACCESS_TOKEN || process.env.META_CAPI_ACCESS_TOKEN || null;
}

async function graph<T>(path: string, params: Record<string, string>): Promise<T> {
  const t = token();
  if (!t) throw new Error('No Meta ads token configured (META_ADS_ACCESS_TOKEN)');
  const qs = new URLSearchParams({ ...params, access_token: t }).toString();
  const res = await fetch(`${GRAPH}/${path}?${qs}`);
  const json = await res.json();
  if (json.error) throw new Error(`Meta: ${json.error.message || JSON.stringify(json.error)}`);
  return json as T;
}

interface InsightRow {
  date_start: string; spend?: string; impressions?: string; reach?: string; clicks?: string;
  actions?: { action_type: string; value: string }[];
}

/** Pull spend/impressions/clicks/leads per day for [since, until] and upsert. */
export async function syncAdSpend(since: string, until: string) {
  const data = await graph<{ data: InsightRow[] }>(`act_${AD_ACCOUNT_ID}/insights`, {
    fields: 'spend,impressions,reach,clicks,actions',
    time_increment: '1',
    time_range: JSON.stringify({ since, until }),
    level: 'account',
  });
  let days = 0;
  for (const r of data.data || []) {
    const leads = (r.actions || []).filter((a) => /^(lead|onsite_conversion\.lead_grouped|leadgen_grouped)$/.test(a.action_type))
      .reduce((m, a) => Math.max(m, Number(a.value) || 0), 0);
    const date = new Date(`${r.date_start}T00:00:00.000Z`);
    await prisma.adSpendDay.upsert({
      where: { accountId_date: { accountId: AD_ACCOUNT_ID, date } },
      create: { accountId: AD_ACCOUNT_ID, date, spend: Number(r.spend) || 0, impressions: Number(r.impressions) || 0, reach: Number(r.reach) || 0, clicks: Number(r.clicks) || 0, leads, currency: 'INR', source: 'api' },
      update: { spend: Number(r.spend) || 0, impressions: Number(r.impressions) || 0, reach: Number(r.reach) || 0, clicks: Number(r.clicks) || 0, leads, source: 'api' },
    });
    days++;
  }
  return days;
}

// ── Breakdowns ───────────────────────────────────────────────────────────────
// The daily table answers "how much and how many leads". These answer "from
// where and from whom", which is what the Meta Ads report needs to show a state
// or platform cut for any date range without hitting the Graph API per request.

interface BreakdownRow extends InsightRow {
  region?: string; publisher_platform?: string; age?: string; gender?: string;
  impression_device?: string; platform_position?: string; dma?: string; hourly_stats_aggregated_by_advertiser_time_zone?: string;
  ad_name?: string; campaign_name?: string;
}

const DIMENSIONS = {
  region: { breakdowns: 'region', key: (r: BreakdownRow) => r.region || 'Unknown' },
  platform: { breakdowns: 'publisher_platform', key: (r: BreakdownRow) => r.publisher_platform || 'unknown' },
  age_gender: { breakdowns: 'age,gender', key: (r: BreakdownRow) => `${r.age || '?'}|${r.gender || 'unknown'}` },
  device: { breakdowns: 'publisher_platform,impression_device', key: (r: BreakdownRow) => r.impression_device || 'unknown' },
  dma: { breakdowns: 'dma', key: (r: BreakdownRow) => r.dma || 'Unknown' },
  placement: { breakdowns: 'publisher_platform,platform_position', key: (r: BreakdownRow) => `${r.publisher_platform || '?'}|${r.platform_position || '?'}` },
  hour: { breakdowns: 'hourly_stats_aggregated_by_advertiser_time_zone', key: (r: BreakdownRow) => (r.hourly_stats_aggregated_by_advertiser_time_zone || '?').slice(0, 2) },
  // Per ad: no breakdown, level=ad; key is the ad name (what the lead webhook stores in utmContent).
  ad: { breakdowns: '', level: 'ad', fields: 'ad_name,campaign_name', key: (r: BreakdownRow) => r.ad_name || '(no name)' },
} as const;

export type Dimension = keyof typeof DIMENSIONS;

function leadsOf(r: InsightRow): number {
  return (r.actions || [])
    .filter((a) => /^(lead|onsite_conversion\.lead_grouped|leadgen_grouped)$/.test(a.action_type))
    .reduce((m, a) => Math.max(m, Number(a.value) || 0), 0);
}

/** Pull one dimension's per-day rows for [since, until] and upsert them. */
export async function syncBreakdown(dim: Dimension, since: string, until: string) {
  const cfg = DIMENSIONS[dim] as { breakdowns: string; level?: string; fields?: string; key: (r: BreakdownRow) => string };
  let path = `act_${AD_ACCOUNT_ID}/insights`;
  let params: Record<string, string> | null = {
    fields: `spend,impressions,reach,clicks,actions${cfg.fields ? `,${cfg.fields}` : ''}`,
    time_increment: '1',
    time_range: JSON.stringify({ since, until }),
    level: cfg.level || 'account',
    limit: '500',
  };
  if (cfg.breakdowns) params.breakdowns = cfg.breakdowns;
  let rows = 0;
  // Several Meta rows can share one key (device is paired with platform), so add them up first.
  const acc = new Map<string, { date: Date; key: string; spend: number; impressions: number; reach: number; clicks: number; leads: number }>();
  // Breakdowns multiply the row count, so follow paging rather than trusting one page.
  for (let page = 0; page < 20 && params; page++) {
    const res: { data: BreakdownRow[]; paging?: { cursors?: { after?: string } } } =
      await graph<{ data: BreakdownRow[]; paging?: { cursors?: { after?: string } } }>(path, params);
    for (const r of res.data || []) {
      const date = new Date(`${r.date_start}T00:00:00.000Z`);
      const key = cfg.key(r);
      const vals = {
        spend: Number(r.spend) || 0, impressions: Number(r.impressions) || 0,
        reach: Number(r.reach) || 0, clicks: Number(r.clicks) || 0, leads: leadsOf(r),
      };
      const k = `${r.date_start}|${key}`;
      const cur = acc.get(k);
      if (cur) { cur.spend += vals.spend; cur.impressions += vals.impressions; cur.reach += vals.reach; cur.clicks += vals.clicks; cur.leads += vals.leads; }
      else acc.set(k, { date, key, ...vals });
    }
    const after = res.paging?.cursors?.after;
    params = after && (res.data || []).length ? { ...params, after } : null;
  }
  for (const v of acc.values()) {
    const { date, key, ...vals } = v;
    await prisma.adBreakdownDay.upsert({
      where: { accountId_date_dimension_key: { accountId: AD_ACCOUNT_ID, date, dimension: dim, key } },
      create: { accountId: AD_ACCOUNT_ID, date, dimension: dim, key, ...vals },
      update: vals,
    });
    rows++;
  }
  return rows;
}

/** All three dimensions for a window. Used by the cron and the manual refresh. */
export async function syncBreakdowns(since: string, until: string) {
  const out: Record<string, number> = {};
  for (const dim of Object.keys(DIMENSIONS) as Dimension[]) {
    out[dim] = await syncBreakdown(dim, since, until).catch((e) => { console.error(`breakdown ${dim} failed:`, (e as Error).message.slice(0, 300)); return 0; });
  }
  return out;
}

interface ActivityRow { event_type: string; event_time: string; extra_data?: string }

/** Top-ups: Meta logs each prepaid payment as a funding_event_successful activity (amount in paise). */
export async function syncTopUps(sinceIso: string) {
  const data = await graph<{ data: ActivityRow[] }>(`act_${AD_ACCOUNT_ID}/activities`, {
    fields: 'event_type,event_time,extra_data',
    since: sinceIso,
    limit: '500',
  });
  let added = 0;
  for (const a of data.data || []) {
    if (a.event_type !== 'funding_event_successful') continue;
    let extra: { amount?: number; currency?: string; network_id?: string } = {};
    try { extra = JSON.parse(a.extra_data || '{}'); } catch { /* ignore */ }
    if (!extra.amount) continue;
    const date = new Date(a.event_time);
    const amount = extra.amount / 100;
    const externalKey = `${AD_ACCOUNT_ID}:${Math.floor(date.getTime() / 1000)}:${amount}`;
    const r = await prisma.adTopUp.upsert({
      where: { externalKey },
      create: { accountId: AD_ACCOUNT_ID, date, amount, currency: extra.currency || 'INR', method: extra.network_id || null, source: 'api', externalKey },
      update: {},
    });
    if (r.createdAt.getTime() > Date.now() - 60_000) added++;
  }
  return added;
}

/** Balance = everything paid in minus everything spent; used when Meta's display string can't be parsed. */
export async function computedBalance(): Promise<number> {
  const [t, s] = await Promise.all([
    prisma.adTopUp.aggregate({ where: { accountId: AD_ACCOUNT_ID }, _sum: { amount: true } }),
    prisma.adSpendDay.aggregate({ where: { accountId: AD_ACCOUNT_ID }, _sum: { spend: true } }),
  ]);
  const { gstPct } = await getMoneySettings();
  return (t._sum.amount || 0) - (s._sum.spend || 0) * (1 + gstPct / 100);
}

/** Prepaid balance: funding_source_details.display_string / balance fields. */
export async function syncBalance(): Promise<number | null> {
  const acc = await graph<{ balance?: string; funding_source_details?: { display_string?: string }; currency?: string; amount_spent?: string }>(`act_${AD_ACCOUNT_ID}`, {
    fields: 'balance,currency,funding_source_details,amount_spent',
  });
  // For prepaid accounts Meta returns the remaining amount in the display string
  // ("Available balance: ₹2,370.00"); `balance` is the unpaid amount for postpaid.
  const ds = acc.funding_source_details?.display_string || '';
  const m = ds.replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
  const bal = m ? Number(m[1]) : await computedBalance();
  if (bal != null) {
    await setSetting(MONEY_SETTINGS.metaBalance, String(bal));
    await setSetting(MONEY_SETTINGS.metaBalanceAt, new Date().toISOString());
  }
  return bal;
}

/** Push once a day when the balance is under the minimum line. */
export async function maybeLowBalanceAlert(balance: number | null) {
  if (balance == null) return false;
  const s = await getMoneySettings();
  if (balance >= s.minBalance) return false;
  const today = dayKey(new Date());
  const last = await prisma.setting.findUnique({ where: { key: MONEY_SETTINGS.lowBalanceAlertOn } });
  if (last?.value === today) return false;
  await sendPushToAll('⚠️ Meta ad balance low', `₹${Math.round(balance).toLocaleString('en-IN')} left (line is ₹${s.minBalance.toLocaleString('en-IN')}). Top up to keep the ads running.`, '/admin/money?tab=ads');
  await setSetting(MONEY_SETTINGS.lowBalanceAlertOn, today);
  return true;
}

export function hasAdsToken() { return !!token(); }

/** Ad + campaign name for a lead's ad_id. The lead webhook reads leads with the
 *  Page token, which can't see ad objects, so ad_name comes back empty there. */
/** Read a lead's ad / ad set / campaign with the ads token (the Page token often returns no ad_id). */
export async function leadAdsMeta(leadgenId: string): Promise<Record<string, string | null> | null> {
  try {
    const j = await graph<Record<string, unknown>>(leadgenId, { fields: 'ad_id,ad_name,adset_id,adset_name,campaign_id,campaign_name,form_id,platform,is_organic,created_time' });
    const o: Record<string, string | null> = {};
    for (const k of Object.keys(j)) o[k] = j[k] == null ? null : String(j[k]);
    return o;
  } catch (e) { console.error('leadAdsMeta failed:', (e as Error).message.slice(0, 200)); return null; }
}

/** Per-ad lead counts by hour for one day (conversion time, account time zone). */
export async function hourlyAdLeads(day: string) {
  const out: { hour: string; adId: string; adName: string; adsetName: string | null; campaignName: string | null; leads: number }[] = [];
  let params: Record<string, string> | null = {
    level: 'ad', fields: 'ad_id,ad_name,adset_name,campaign_name,actions',
    time_range: JSON.stringify({ since: day, until: day }),
    breakdowns: 'hourly_stats_aggregated_by_advertiser_time_zone',
    action_report_time: 'conversion', limit: '500',
  };
  for (let page = 0; page < 10 && params; page++) {
    const res: { data: (BreakdownRow & { ad_id?: string; ad_name?: string; adset_name?: string; campaign_name?: string })[]; paging?: { cursors?: { after?: string } } } =
      await graph(`act_${AD_ACCOUNT_ID}/insights`, params);
    for (const r of res.data || []) {
      const n = leadsOf(r);
      if (n > 0 && r.ad_id) out.push({ hour: (r.hourly_stats_aggregated_by_advertiser_time_zone || '??').slice(0, 2), adId: r.ad_id, adName: r.ad_name || r.ad_id, adsetName: r.adset_name || null, campaignName: r.campaign_name || null, leads: n });
    }
    const after = res.paging?.cursors?.after;
    params = after && (res.data || []).length ? { ...params, after } : null;
  }
  return out;
}

/** Form name by id (ads token). */
export async function formNameFor(formId: string): Promise<string | null> {
  try { const j = await graph<{ name?: string }>(formId, { fields: 'name' }); return j.name || null; } catch { return null; }
}

export async function adNamesFor(adId: string): Promise<{ adName: string | null; campaignName: string | null }> {
  try {
    const ad = await graph<{ name?: string; campaign?: { name?: string } }>(adId, { fields: 'name,campaign{name}' });
    return { adName: ad.name || null, campaignName: ad.campaign?.name || null };
  } catch { return { adName: null, campaignName: null }; }
}

/** Hourly pulse: push today's numbers (IST day, the ad account's timezone) when
 *  they moved since the last pulse. Silent while nothing is delivering. */
export async function adsPulse(balance: number | null): Promise<string | null> {
  const ist = new Date(Date.now() + 330 * 60_000);
  const day = ist.toISOString().slice(0, 10);
  const row = await prisma.adSpendDay.findUnique({
    where: { accountId_date: { accountId: AD_ACCOUNT_ID, date: new Date(`${day}T00:00:00.000Z`) } },
  });
  const now = { day, spend: row?.spend || 0, impressions: row?.impressions || 0, reach: row?.reach || 0, clicks: row?.clicks || 0, leads: row?.leads || 0 };
  const lastRaw = await prisma.setting.findUnique({ where: { key: 'ads_pulse_last' } });
  const last = lastRaw ? JSON.parse(lastRaw.value) as typeof now : null;
  const prev = last?.day === day ? last : { ...now, spend: 0, impressions: 0, reach: 0, clicks: 0, leads: 0 };
  await setSetting('ads_pulse_last', JSON.stringify(now));
  if (now.impressions === prev.impressions && now.leads === prev.leads) return null;
  const n = (v: number) => v.toLocaleString('en-IN');
  const newLeads = now.leads - prev.leads;
  const title = newLeads > 0 ? `🎉 +${newLeads} lead${newLeads > 1 ? 's' : ''} from ads` : '📈 Ads today';
  const body = `₹${n(Math.round(now.spend))} spent · ${n(now.impressions)} impressions (+${n(now.impressions - prev.impressions)}) · ${n(now.reach)} reached · ${n(now.clicks)} clicks · ${now.leads} lead${now.leads === 1 ? '' : 's'}`
    + (now.leads ? ` · ₹${n(Math.round(now.spend / now.leads))}/lead` : '')
    + (balance != null ? ` · balance ₹${n(Math.round(balance))}` : '');
  await sendPushToAll(title, body, '/admin/money?tab=ads');
  return body;
}

/** Self-heal for the twice-daily GitHub cron, which often fires hours late:
 *  if the last balance sync is older than `maxAgeHours`, re-pull the last 3 days
 *  + balance. Meant to run via next/server `after()` from admin pages, so the
 *  page never waits on Meta. Cheap no-op when fresh. */
export async function syncIfStale(maxAgeHours = 6): Promise<boolean> {
  if (!hasAdsToken()) return false;
  const at = await prisma.setting.findUnique({ where: { key: MONEY_SETTINGS.metaBalanceAt } });
  const ageMs = at?.value ? Date.now() - new Date(at.value).getTime() : Infinity;
  if (ageMs < maxAgeHours * 3600_000) return false;
  try {
    await syncAdSpend(dayKey(new Date(Date.now() - 3 * 86400_000)), dayKey(new Date()));
    const balance = await syncBalance();
    await maybeLowBalanceAlert(balance);
    return true;
  } catch { return false; }
}

/** Spend and Meta-counted leads per ad (by ad name — the same name the lead
 *  webhook stores in utmContent). since/until = YYYY-MM-DD; omitted = all time. */
export async function spendByAd(since?: string, until?: string): Promise<{ adName: string; campaignName: string; spend: number; leads: number }[]> {
  const params: Record<string, string> = { level: 'ad', fields: 'ad_name,campaign_name,spend,actions', limit: '200' };
  if (since && until) params.time_range = JSON.stringify({ since, until });
  else params.date_preset = 'maximum';
  const out: { adName: string; campaignName: string; spend: number; leads: number }[] = [];
  let page = await graph<{ data: (InsightRow & { ad_name?: string; campaign_name?: string })[]; paging?: { next?: string } }>(`act_${AD_ACCOUNT_ID}/insights`, params);
  for (let i = 0; i < 10; i++) {
    for (const r of page.data || []) {
      const leads = Number(r.actions?.find((a) => a.action_type === 'lead' || a.action_type === 'leadgen_grouped')?.value || 0);
      out.push({ adName: r.ad_name || '(no name)', campaignName: r.campaign_name || '', spend: Number(r.spend) || 0, leads });
    }
    if (!page.paging?.next) break;
    const res = await fetch(page.paging.next);
    page = await res.json();
  }
  return out;
}


/** What the account looks like right now: campaigns, ad sets (budget + targeting
 *  summary) and every ad with its delivery status. Three Graph calls; callers
 *  should treat a failure as "unknown", never block a page on it. */
export interface LiveAd { id: string; name: string; status: string; effectiveStatus: string; createdAt: string; adSet: string; issues: string | null }
export interface LiveSnapshot {
  at: string;
  campaigns: { name: string; status: string; effectiveStatus: string; objective: string | null; dailyBudget: number | null }[];
  adSets: { name: string; campaign: string; status: string; effectiveStatus: string; dailyBudget: number | null; updatedAt: string | null; targeting: string }[];
  ads: LiveAd[];
}
export async function liveAccountSnapshot(): Promise<LiveSnapshot> {
  type Any = Record<string, unknown>;
  const [camps, sets, ads] = await Promise.all([
    graph<{ data: Any[] }>(`act_${AD_ACCOUNT_ID}/campaigns`, { fields: 'name,status,effective_status,objective,daily_budget', limit: '50' }),
    graph<{ data: Any[] }>(`act_${AD_ACCOUNT_ID}/adsets`, { fields: 'name,status,effective_status,daily_budget,targeting,updated_time,campaign{name}', limit: '50' }),
    graph<{ data: Any[] }>(`act_${AD_ACCOUNT_ID}/ads`, { fields: 'name,status,effective_status,created_time,adset{name},issues_info', limit: '200' }),
  ]);
  // INR budgets come back in paise-like minor units (offset 100).
  const money = (v: unknown) => v != null && v !== '' ? Number(v) / 100 : null;
  const summarize = (t: Any | undefined): string => {
    if (!t) return '';
    const geo = (t.geo_locations || {}) as Any;
    const parts: string[] = [];
    const countries = (geo.countries as string[] | undefined) || [];
    const regions = ((geo.regions as { name?: string }[] | undefined) || []).map((r) => r.name).filter(Boolean) as string[];
    if (countries.length) parts.push(countries.join(' '));
    if (regions.length) parts.push(regions.map((r) => ({ California: 'CA', Florida: 'FL', Texas: 'TX', Utah: 'UT', Washington: 'WA', 'New York': 'NY' } as Record<string, string>)[r] || r).join(' '));
    if (t.age_min || t.age_max) parts.push(`${t.age_min || 18}–${t.age_max || 65}`);
    const flex = (t.flexible_spec as Any[] | undefined) || [];
    const interests = flex.reduce((n, f) => n + (((f.interests as unknown[]) || []).length), 0);
    if (interests) parts.push(`${interests} interest${interests === 1 ? '' : 's'}`);
    const auto = (t.targeting_automation as Any | undefined)?.advantage_audience;
    if (auto != null) parts.push(`Advantage Audience ${Number(auto) ? 'ON' : 'OFF'}`);
    const pubs = (t.publisher_platforms as string[] | undefined) || [];
    parts.push(pubs.length ? pubs.map((p) => p === 'facebook' ? 'FB' : p === 'instagram' ? 'IG' : p).join(' + ') : 'all platforms');
    const pos = (t.facebook_positions as string[] | undefined) || [];
    parts.push(pos.length ? `${pos.length} placements` : 'all placements');
    return parts.join(' · ');
  };
  return {
    at: new Date().toISOString(),
    campaigns: (camps.data || []).map((c) => ({ name: String(c.name), status: String(c.status), effectiveStatus: String(c.effective_status), objective: (c.objective as string) || null, dailyBudget: money(c.daily_budget) })),
    adSets: (sets.data || []).map((a) => ({ name: String(a.name), campaign: String((a.campaign as Any | undefined)?.name || ''), status: String(a.status), effectiveStatus: String(a.effective_status), dailyBudget: money(a.daily_budget), updatedAt: (a.updated_time as string) || null, targeting: summarize(a.targeting as Any | undefined) })),
    ads: (ads.data || []).map((a) => ({
      id: String(a.id), name: String(a.name), status: String(a.status), effectiveStatus: String(a.effective_status), createdAt: String(a.created_time || ''),
      adSet: String((a.adset as Any | undefined)?.name || ''),
      issues: ((a.issues_info as { error_summary?: string }[] | undefined) || []).map((i) => i.error_summary).filter(Boolean).join('; ') || null,
    })),
  };
}

/** Per-ad reach, frequency and video watch numbers for one date range, read live
 *  from Meta. Reach isn't additive across days, so it can't come from the daily
 *  tables: one call for the whole range gives Meta's own de-duplicated reach.
 *  Keyed by ad name (same key as the per-ad rows); ads sharing a name are added
 *  together and their frequency recomputed from the sums. */
export interface AdVideoStats {
  impressions: number; reach: number; frequency: number | null;
  plays: number; views3s: number; thruplays: number;
  p25: number; p50: number; p75: number; p100: number;
  avgWatchSec: number | null;
}
export async function adVideoStats(since: string, until: string): Promise<Record<string, AdVideoStats>> {
  type Act = { action_type: string; value: string }[] | undefined;
  type Row = {
    ad_name?: string; impressions?: string; reach?: string; actions?: Act;
    video_play_actions?: Act; video_thruplay_watched_actions?: Act;
    video_p25_watched_actions?: Act; video_p50_watched_actions?: Act;
    video_p75_watched_actions?: Act; video_p100_watched_actions?: Act;
    video_avg_time_watched_actions?: Act;
  };
  const sum = (a: Act, type = 'video_view') => (a || []).filter((x) => x.action_type === type).reduce((s, x) => s + (Number(x.value) || 0), 0);
  const out: Record<string, AdVideoStats & { watchSecTotal: number }> = {};
  let params: Record<string, string> | null = {
    level: 'ad',
    fields: 'ad_name,impressions,reach,actions,video_play_actions,video_thruplay_watched_actions,video_p25_watched_actions,video_p50_watched_actions,video_p75_watched_actions,video_p100_watched_actions,video_avg_time_watched_actions',
    time_range: JSON.stringify({ since, until }),
    limit: '200',
  };
  for (let page = 0; page < 10 && params; page++) {
    const res: { data: Row[]; paging?: { cursors?: { after?: string } } } = await graph(`act_${AD_ACCOUNT_ID}/insights`, params);
    for (const r of res.data || []) {
      const k = r.ad_name || '(no name)';
      const plays = sum(r.video_play_actions);
      const avg = sum(r.video_avg_time_watched_actions);
      const cur = out[k] || { impressions: 0, reach: 0, frequency: null, plays: 0, views3s: 0, thruplays: 0, p25: 0, p50: 0, p75: 0, p100: 0, avgWatchSec: null, watchSecTotal: 0 };
      cur.impressions += Number(r.impressions) || 0;
      cur.reach += Number(r.reach) || 0;
      cur.plays += plays;
      cur.views3s += sum(r.actions); // action_type video_view = 3-second views
      cur.thruplays += sum(r.video_thruplay_watched_actions);
      cur.p25 += sum(r.video_p25_watched_actions);
      cur.p50 += sum(r.video_p50_watched_actions);
      cur.p75 += sum(r.video_p75_watched_actions);
      cur.p100 += sum(r.video_p100_watched_actions);
      cur.watchSecTotal += avg * plays; // weight the average by plays so same-name ads combine correctly
      out[k] = cur;
    }
    const after = res.paging?.cursors?.after;
    params = after && (res.data || []).length ? { ...params, after } : null;
  }
  const final: Record<string, AdVideoStats> = {};
  for (const [k, v] of Object.entries(out)) {
    const { watchSecTotal, ...rest } = v;
    final[k] = { ...rest, frequency: v.reach ? v.impressions / v.reach : null, avgWatchSec: v.plays ? watchSecTotal / v.plays : null };
  }
  return final;
}
