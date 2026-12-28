import { NextRequest, NextResponse, after } from 'next/server';
import { rateLimitIp } from '@/lib/rateLimit';
import { prisma } from '@/lib/prisma';
import { savedVia } from '@/lib/foundVia';
import { heardFromValue } from '@/lib/heardFrom';
import { notifyNewLead, sendCroChecklist } from '@/lib/email';
import { mintChecklistToken, isChecklistToken, CHECKLIST_LINK_TTL_MS } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const SITE_URL = 'https://rachnabuilds.com';
const EMAILED_NOTE = 'Checklist emailed — email NOT yet confirmed (no link opened)';
const CONFIRMED_NOTE = 'Opened the emailed checklist link ✓ — email confirmed';

/** "mystore.com" / "https://mystore.com/" → "https://mystore.com". Null if blank, false if junk. */
function normaliseStoreUrl(raw: unknown): string | null | false {
  const v = String(raw ?? '').trim();
  if (!v) return null;
  if (v.length > 200 || /\s/.test(v)) return false;
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    if (!u.hostname.includes('.')) return false;
    return `https://${u.hostname}${u.pathname === '/' ? '' : u.pathname}`;
  } catch {
    return false;
  }
}

// Form submit: save the lead and EMAIL the checklist. Nothing unlocks on the
// page — only the link inside the email does, so fake addresses get nothing.
export async function POST(req: NextRequest) {
  try {
    if (!(await rateLimitIp(req, 'cro-checklist', 5, 3600_000))) {
      return NextResponse.json({ error: 'Too many requests — please try again later.' }, { status: 429 });
    }
    const { name, email, storeUrl, heardFrom } = await req.json();
    const heard = heardFromValue(heardFrom);
    if (!email?.trim() || String(email).length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Valid email required' }, { status: 400 });
    }
    const store = normaliseStoreUrl(storeUrl);
    if (store === false) {
      return NextResponse.json({ error: 'That store link doesn\'t look right — e.g. yourstore.com' }, { status: 400 });
    }
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanName = typeof name === 'string' ? name.trim().slice(0, 120) : '';

    const lead = await prisma.contactLead.create({
      data: {
        name: cleanName || 'CRO Checklist Download',
        email: cleanEmail,
        phone: null,
        service: 'CRO Checklist',
        budget: null,
        message: [
          'Requested the 50-point Shopify CRO Checklist',
          store ? `Store: ${store}` : 'Store: not given',
          EMAILED_NOTE,
        ].join('\n'),
        status: 'new',
        foundVia: savedVia(req),
        heardFrom: heard,
      },
    });

    const token = await mintChecklistToken(lead.id);
    const accessUrl = `${SITE_URL}/tools/cro-checklist?lead=${lead.id}&access=${encodeURIComponent(token)}`;
    const sent = await sendCroChecklist({ name: cleanName || null, email: cleanEmail, accessUrl });

    after(() => notifyNewLead({
      source: 'CRO Checklist',
      fields: [
        { label: 'Name',  value: cleanName || '—' },
        { label: 'Email', value: cleanEmail },
        { label: 'Store', value: store || 'not given' },
        ...(heard ? [{ label: 'Heard about us', value: heard }] : []),
        { label: 'Checklist email', value: sent.ok ? 'sent — waiting for them to open the link' : `FAILED to send (${sent.reason || 'unknown'})` },
      ],
      message: 'Requested the 50-point Shopify CRO Checklist. Email counts as real only once they open the link in it — you will see "email confirmed" on the lead in admin.',
    }).then(() => undefined, () => undefined));

    if (!sent.ok) {
      return NextResponse.json({ error: 'We couldn\'t send the email right now — please try again in a minute.' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[cro-checklist]', err);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}

// Emailed link: ?lead=<id>&access=<token>. Valid → unlock cookie + mark the
// lead's email as confirmed (first open only).
export async function GET(req: NextRequest) {
  const leadId = req.nextUrl.searchParams.get('lead') || '';
  const token = req.nextUrl.searchParams.get('access');
  if (!leadId || leadId.length > 40 || !(await isChecklistToken(leadId, token))) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  try {
    const lead = await prisma.contactLead.findUnique({ where: { id: leadId }, select: { message: true } });
    if (!lead) return NextResponse.json({ ok: false }, { status: 403 });
    if (lead.message.includes(EMAILED_NOTE)) {
      await prisma.contactLead.update({
        where: { id: leadId },
        data: { message: lead.message.replace(EMAILED_NOTE, `${CONFIRMED_NOTE} (${new Date().toISOString().slice(0, 10)})`) },
      });
    }
  } catch (err) {
    console.error('[cro-checklist] confirm', err);
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set('checklist_access', '1', { path: '/', maxAge: Math.floor(CHECKLIST_LINK_TTL_MS / 1000), sameSite: 'lax' });
  return res;
}
