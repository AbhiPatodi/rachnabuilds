// Read-only list of recent enquiries for Growth Hub (the owner's reporting
// system). It can only be read with GROWTH_HUB_KEY and never changes a lead.
// It leaves out messages, phone numbers, budgets, form answers and notes.
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { safeEqual } from '@/lib/auth';
import { channelOf } from '@/lib/money';

export const dynamic = 'force-dynamic';

const DAYS = 90;
const LIMIT = 2000;

const realEmail = (e: string) => (e.endsWith('@no-email.local') ? '' : e.toLowerCase());

function funnelForm(l: { stage: string; utmMedium: string | null }) {
  if (l.utmMedium === 'instant-form') return 'Facebook or Instagram ad form';
  if (l.utmMedium === 'cold-email') return 'Cold email reply';
  if (l.utmMedium === 'manual') return 'Added in admin';
  if (l.utmMedium === 'free-audit') return 'Free audit';
  return l.stage === 'applied' ? 'Training application' : 'Training sign-up';
}

function funnelChannel(l: { utmSource: string | null; utmMedium: string | null; utmCampaign: string | null }) {
  const c = channelOf(l);
  // channelOf calls every hand-added lead a referral; keep what was actually chosen.
  if (c !== 'referral' || l.utmSource === 'referral') return c;
  return l.utmSource === 'linkedin' ? 'linkedin' : 'unknown';
}

export async function GET(req: NextRequest) {
  const key = process.env.GROWTH_HUB_KEY;
  if (!key || key.length < 32 || !safeEqual(req.headers.get('authorization'), `Bearer ${key}`)) {
    return new NextResponse('Not found', { status: 404 });
  }
  try {
    const since = new Date(Date.now() - DAYS * 24 * 3600_000);
    // Older leads are included when their status moved recently, so a late "won" still arrives.
    const where = { OR: [{ createdAt: { gte: since } }, { updatedAt: { gte: since } }] };
    const opts = { where, orderBy: { createdAt: 'desc' as const }, take: LIMIT };
    const base = { id: true, name: true, email: true, status: true, createdAt: true, foundVia: true };
    const [contact, portal, funnel] = await Promise.all([
      prisma.contactLead.findMany({ ...opts, select: { ...base, service: true, message: true } }),
      prisma.portalLead.findMany({ ...opts, select: base }),
      prisma.funnelLead.findMany({ ...opts, select: { ...base, stage: true, utmSource: true, utmMedium: true, utmCampaign: true } }),
    ]);

    const row = (kind: string, form: string, channel: string, l: { id: string; name: string; email: string; status: string; createdAt: Date; foundVia: string | null }) =>
      ({ id: `${kind}:${l.id}`, name: l.name, email: realEmail(l.email), form, channel, status: l.status, createdAt: l.createdAt.toISOString(), foundVia: l.foundVia });

    const leads = [
      ...contact
        // A checklist request counts only once the person opened the emailed link.
        .filter((l) => l.service !== 'CRO Checklist' || l.message.includes('email confirmed'))
        .map((l) => row('contact', l.service === 'CRO Checklist' ? 'Checklist download' : 'Contact form', 'website', l)),
      ...portal.map((l) => row('portal', 'Start a project', 'website', l)),
      ...funnel.map((l) => row('funnel', funnelForm(l), funnelChannel(l), l)),
    ];
    return NextResponse.json({ since: since.toISOString(), leads }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('[growth-hub/leads]', err);
    return NextResponse.json({ error: 'Could not read leads' }, { status: 500 });
  }
}
