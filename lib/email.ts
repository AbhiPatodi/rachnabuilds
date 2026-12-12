import { sendViaGmail } from './googleCalendar';
import { prisma } from './prisma';
import { CHECKLIST } from './croChecklist';

const ADMIN_EMAIL = 'hello@rachnabuilds.com';

/** Record a lead-facing funnel email in the log shown on the admin lead page. */
async function logFunnelEmail(
  email: string,
  kind: string,
  subject: string,
  result: { ok: boolean; reason?: string },
): Promise<void> {
  try {
    await prisma.funnelEmailLog.create({
      data: { email: email.toLowerCase(), kind, subject, ok: result.ok, error: result.reason || null },
    });
  } catch (err) {
    console.error('funnel email log failed', err);
  }
}
const SITE_URL = 'https://rachnabuilds.com';

// ─── Base layout ─────────────────────────────────────────────────────────────

// User-supplied values (lead names, store names, comments) land in these
// emails, which are sent from our own Gmail — escape so a crafted name can't
// inject links/markup into mail that carries our reputation.
function esc(v: unknown): string {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** `why` = the footer's "You received this because …" line (default: clients). */
function base(preheader: string, bodyHtml: string, why = 'you are a client of Rachna Builds'): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <meta http-equiv="X-UA-Compatible" content="IE=edge"/>
  <title>Rachna Builds</title>
  <!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
</head>
<body style="margin:0;padding:0;background:#F1F5F9;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
  <!-- Preheader (hidden preview text) -->
  <div style="display:none;font-size:1px;color:#F1F5F9;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${preheader}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1F5F9;">
    <tr>
      <td align="center" style="padding:40px 16px 48px;">

        <!-- Card -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;">

          <!-- Logo header -->
          <tr>
            <td style="background:#0B0F1A;padding:24px 36px 22px;border-radius:12px 12px 0 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <span style="font-size:20px;font-weight:800;color:#06D6A0;letter-spacing:-0.5px;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">Rachna<span style="color:#ffffff;">Builds</span></span>
                  </td>
                  <td align="right">
                    <span style="font-size:11px;color:#4A5568;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;letter-spacing:0.05em;text-transform:uppercase;">Client Portal</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:#ffffff;padding:36px 36px 32px;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
              ${bodyHtml}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#F8FAFC;padding:20px 36px;border-top:1px solid #E2E8F0;border-radius:0 0 12px 12px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="font-size:12px;color:#94A3B8;line-height:1.7;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
                    You received this because ${why}.
                    Questions? Reply to this email or write to
                    <a href="mailto:hello@rachnabuilds.com" style="color:#06D6A0;text-decoration:none;">hello@rachnabuilds.com</a>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <a href="${SITE_URL}" style="font-size:11px;color:#CBD5E1;text-decoration:none;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;white-space:nowrap;">rachnabuilds.com</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// ─── Component helpers ────────────────────────────────────────────────────────

function heading(text: string): string {
  return `<h1 style="margin:0 0 6px;font-size:24px;font-weight:800;color:#0F172A;letter-spacing:-0.5px;line-height:1.25;">${esc(text)}</h1>`;
}

function subheading(text: string): string {
  return `<p style="margin:0 0 24px;font-size:14px;color:#64748B;line-height:1.5;">${esc(text)}</p>`;
}

function bodyText(html: string): string {
  return `<p style="margin:0 0 16px;font-size:15px;color:#334155;line-height:1.7;">${html}</p>`;
}

function em(text: string): string {
  return `<strong style="color:#0F172A;font-weight:700;">${esc(text)}</strong>`;
}

function accentText(text: string): string {
  return `<span style="color:#06D6A0;font-weight:600;">${esc(text)}</span>`;
}

function divider(): string {
  return `<hr style="border:none;border-top:1px solid #E2E8F0;margin:24px 0;"/>`;
}

function infoBox(rows: Array<{ label: string; value: string }>): string {
  const cells = rows.map(r => `
    <tr>
      <td style="padding:10px 16px;border-bottom:1px solid #F1F5F9;vertical-align:top;">
        <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:#94A3B8;">${esc(r.label)}</span>
      </td>
      <td style="padding:10px 16px;border-bottom:1px solid #F1F5F9;vertical-align:top;">
        <span style="font-size:14px;color:#1E293B;font-weight:500;">${
          /^https:\/\/wa\.me\//.test(r.value)
            ? `<a href="${esc(r.value)}" style="display:inline-block;padding:9px 14px 9px 10px;border:1px solid #E2E8F0;border-radius:8px;color:#1E293B;font-weight:700;text-decoration:none;"><img src="${SITE_URL}/email/whatsapp.png" width="18" height="18" alt="" style="vertical-align:-4px;margin-right:8px;border:0;">Open WhatsApp</a>`
            : /^sms:[^\s"<>]+$/.test(r.value)
              ? `<a href="${esc(r.value)}" style="display:inline-block;padding:9px 14px 9px 10px;border:1px solid #E2E8F0;border-radius:8px;color:#1E293B;font-weight:700;text-decoration:none;"><img src="${SITE_URL}/email/imessage.png" width="18" height="18" alt="" style="vertical-align:-4px;margin-right:8px;border:0;">Open iMessage</a>`
              : /^https:\/\/[^\s"<>]+$/.test(r.value)
                ? `<a href="${esc(r.value)}" style="color:#06D6A0;font-weight:700;">${esc(r.value.replace('https://', ''))} ↗</a>`
                : esc(r.value)
        }</span>
      </td>
    </tr>`).join('');

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;margin:20px 0;overflow:hidden;">
      ${cells}
    </table>`;
}

function quoteBox(text: string): string {
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:20px 0;">
      <tr>
        <td style="border-left:3px solid #06D6A0;padding:12px 18px;background:#F0FDF9;border-radius:0 6px 6px 0;">
          <p style="margin:0;font-size:14px;color:#334155;line-height:1.7;font-style:italic;">${esc(text)}</p>
        </td>
      </tr>
    </table>`;
}

function ctaButton(label: string, url: string): string {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0 8px;">
      <tr>
        <td style="background:#06D6A0;border-radius:8px;">
          <a href="${url}" style="display:inline-block;padding:13px 30px;background:#06D6A0;color:#0B0F1A;font-size:14px;font-weight:800;text-decoration:none;border-radius:8px;letter-spacing:-0.01em;">${label} →</a>
        </td>
      </tr>
    </table>
    <p style="margin:8px 0 0;font-size:12px;color:#94A3B8;">Or copy this link: <a href="${url}" style="color:#06D6A0;text-decoration:none;">${url}</a></p>`;
}

function adminCtaButton(label: string, url: string): string {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0 8px;">
      <tr>
        <td style="background:#1E293B;border-radius:8px;border:1px solid #334155;">
          <a href="${url}" style="display:inline-block;padding:13px 30px;background:#1E293B;color:#06D6A0;font-size:14px;font-weight:800;text-decoration:none;border-radius:8px;letter-spacing:-0.01em;">${label} →</a>
        </td>
      </tr>
    </table>`;
}

// ─── Low-level wrapper ────────────────────────────────────────────────────────

export async function sendEmail(
  to: string,
  subject: string,
  html: string,
): Promise<{ ok: boolean; reason?: string }> {
  // Sends from the connected Google account (hello@rachnabuilds.com) via the Gmail API.
  return sendViaGmail(to, subject, html);
}

// ─── Client notifications ─────────────────────────────────────────────────────

/** Who gets the "do something now" internal alerts. */
export const ALERT_RECIPIENTS = ['hello@rachnabuilds.com', 'abhipatodi1100@gmail.com'];

/**
 * A cold-email prospect asked for their report and it is built, but nothing goes
 * out until a human has read it. Push alone is missable, so this lands in both
 * inboxes with the report link and the approve link side by side.
 */
export async function sendReportAwaitingApproval(opts: {
  storeName: string; prospectEmail: string; prospectName?: string | null;
  finding?: string | null; issueCount?: number | null; reportUrl: string;
}) {
  const subject = `Check before sending: ${opts.storeName}`;
  const html = base(`${opts.storeName} asked for their store check-up`, `
    ${heading('A prospect is waiting for their report')}
    ${bodyText(`<b>${esc(opts.storeName)}</b> replied to the cold email asking for the check-up, and the report is now built.`)}
    ${bodyText(`Nothing has been sent to them. Read the report first — if anything in it is wrong, fix it before they ever see it.`)}
    ${opts.finding ? bodyText(`What the email opened with: <i>${esc(opts.finding)}</i>`) : ''}
    ${opts.issueCount ? bodyText(`Findings in the report: <b>${opts.issueCount}</b>`) : ''}
    ${adminCtaButton('Read the report', opts.reportUrl)}
    ${bodyText(`When it looks right, approve it here and it goes back in their own email thread: <a href="https://rachnabuilds.com/admin/outreach" style="color:#06D6A0;text-decoration:none;">Admin → Outreach</a>`)}
    ${bodyText(`Prospect: ${esc(opts.prospectName || '')} &lt;${esc(opts.prospectEmail)}&gt;`)}
  `);
  return Promise.all(ALERT_RECIPIENTS.map((to) => sendEmail(to, subject, html)));
}

/** Contract is ready to sign — sent to client */
export async function notifyContractReady(
  clientEmail: string,
  clientName: string,
  projectName: string,
  portalUrl: string,
  paymentInfo?: {
    totalFee?: string;
    schedule?: { label: string; amount: string; timing: string }[];
    paymentMethods?: { upiId?: string; paypalLink?: string; bankDetails?: string };
  },
): Promise<{ ok: boolean; reason?: string }> {
  const firstName = clientName.split(' ')[0];

  // Build optional payment section for email
  let paymentBlock = '';
  if (paymentInfo) {
    const rows = paymentInfo.schedule?.filter(r => r.label || r.amount) ?? [];
    const pm = paymentInfo.paymentMethods;
    const hasPayMethod = pm && (pm.upiId || pm.paypalLink || pm.bankDetails);

    if (paymentInfo.totalFee || rows.length || hasPayMethod) {
      let pmHtml = '';
      if (hasPayMethod) {
        pmHtml += `<p style="margin:12px 0 4px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64748B;">How to Pay</p>`;
        if (pm?.upiId) pmHtml += `<p style="margin:0 0 4px;font-size:13px;color:#334155;"><strong>UPI:</strong> <code style="background:#F1F5F9;padding:2px 6px;border-radius:4px;">${pm.upiId}</code></p>`;
        if (pm?.paypalLink) pmHtml += `<p style="margin:0 0 4px;font-size:13px;color:#334155;"><strong>PayPal:</strong> <a href="${pm.paypalLink}" style="color:#06D6A0;">${pm.paypalLink}</a></p>`;
        if (pm?.bankDetails) pmHtml += `<p style="margin:0 0 4px;font-size:13px;color:#334155;white-space:pre-line;"><strong>Bank:</strong> ${pm.bankDetails}</p>`;
      }
      paymentBlock = `
      ${divider()}
      <p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64748B;">Payment Summary</p>
      ${paymentInfo.totalFee ? `<p style="margin:0 0 8px;font-size:15px;font-weight:700;color:#0F172A;">Total: ${paymentInfo.totalFee}</p>` : ''}
      ${rows.map(r => `<p style="margin:0 0 4px;font-size:13px;color:#334155;">${r.label}${r.amount ? ` — <strong>${r.amount}</strong>` : ''} <span style="color:#94A3B8;">(${r.timing})</span></p>`).join('')}
      ${pmHtml}`;
    }
  }

  const html = base(
    `Your contract for ${projectName} is ready to sign.`,
    `
    ${heading('Your contract is ready to sign')}
    ${subheading('Action required — please review and sign at your earliest convenience.')}
    ${bodyText(`Hi ${em(firstName)},`)}
    ${bodyText(`Rachna has prepared and sent your contract for the project below. Please log in to your client portal to review the full terms and sign it digitally.`)}
    ${infoBox([
      { label: 'Project', value: projectName },
      { label: 'Next step', value: 'Review & sign the contract in your portal' },
    ])}
    ${ctaButton('Review & Sign Contract', portalUrl)}
    ${paymentBlock}
    ${divider()}
    ${bodyText(`If you have any questions before signing, simply reply to this email or message Rachna directly at <a href="mailto:hello@rachnabuilds.com" style="color:#06D6A0;text-decoration:none;">hello@rachnabuilds.com</a>.`)}
    `,
  );

  return sendEmail(clientEmail, `Contract ready to sign — ${projectName}`, html);
}

/** Contract signed by client — sent to Rachna (admin) */
export async function notifyContractSigned(
  clientName: string,
  projectName: string,
  phase: number,
  phaseLabel: string | null | undefined,
  signedAt: Date,
  adminUrl: string,
): Promise<{ ok: boolean; reason?: string }> {
  const phaseDisplay = phaseLabel ? `Phase ${phase} — ${phaseLabel}` : `Phase ${phase}`;
  const dateStr = signedAt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  const html = base(
    `${clientName} just signed the contract for ${projectName}.`,
    `
    ${heading('Contract signed ✓')}
    ${subheading(`${clientName} has digitally signed the contract.`)}
    ${bodyText(`Good news — your client has reviewed and signed the contract. Here are the details:`)}
    ${infoBox([
      { label: 'Client', value: clientName },
      { label: 'Project', value: projectName },
      { label: 'Phase', value: phaseDisplay },
      { label: 'Signed at', value: dateStr },
    ])}
    ${ctaButton('View Contract in Admin', adminUrl)}
    ${divider()}
    ${bodyText(`The contract is now locked. You can view the client's signature and proceed with the project.`)}
    `,
  );

  return sendEmail(ADMIN_EMAIL, `✓ Contract signed — ${clientName} · ${projectName}`, html);
}

/** New document shared by admin — sent to client */
export async function notifyDocumentAdded(
  clientEmail: string,
  clientName: string,
  docTitle: string,
  projectName: string,
  portalUrl: string,
): Promise<{ ok: boolean; reason?: string }> {
  const firstName = clientName.split(' ')[0];
  const html = base(
    `Rachna has shared a new document on ${projectName}.`,
    `
    ${heading('New document shared with you')}
    ${subheading('A file is waiting for you in your client portal.')}
    ${bodyText(`Hi ${em(firstName)},`)}
    ${bodyText(`Rachna has added a new document to your project. You can view, download, and confirm receipt directly from your portal.`)}
    ${infoBox([
      { label: 'Document', value: docTitle },
      { label: 'Project', value: projectName },
    ])}
    ${ctaButton('View Document', portalUrl)}
    `,
  );

  return sendEmail(clientEmail, `New document: ${docTitle}`, html);
}

/** Client posted a comment — sent to Rachna */
export async function notifyClientComment(
  projectName: string,
  clientName: string,
  commentText: string,
  adminProjectUrl: string,
): Promise<{ ok: boolean; reason?: string }> {
  const preview = commentText.length > 300 ? commentText.slice(0, 300) + '…' : commentText;
  const html = base(
    `${clientName} left a comment on ${projectName}.`,
    `
    ${heading('New comment from client')}
    ${subheading(`${projectName} · ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`)}
    ${bodyText(`${accentText(clientName)} left a comment in their client portal:`)}
    ${quoteBox(preview)}
    ${adminCtaButton('View in Admin', adminProjectUrl)}
    ${divider()}
    ${bodyText(`<span style="font-size:13px;color:#94A3B8;">You can reply directly from the project's Messages tab in your admin panel.</span>`)}
    `,
  );

  return sendEmail(ADMIN_EMAIL, `💬 ${clientName} commented — ${projectName}`, html);
}

// ─── Lead notifications ───────────────────────────────────────────────────────

/** New lead from any public form — sent to Rachna (admin) */
export async function notifyNewLead(opts: {
  source: string;           // e.g. "Contact Form", "Free Audit", "CRO Checklist", "Get Started"
  fields: Array<{ label: string; value: string }>;
  message?: string;         // optional quote block
  adminPath?: string;       // where the "View" button goes (defaults by source)
}): Promise<{ ok: boolean; reason?: string }> {
  const { source, fields, message } = opts;
  // Each source lands in a different admin inbox — link to the right one.
  const defaultPath: Record<string, string> = {
    'Contact Form': '/admin/leads',
    'CRO Checklist': '/admin/leads',
    'Get Started': '/admin/portal-leads',
  };
  const adminPath = opts.adminPath ?? defaultPath[source] ?? '/admin/funnel-leads';
  const subjectEmoji: Record<string, string> = {
    'Contact Form': '📬',
    'Free Audit': '🔍',
    'CRO Checklist': '📋',
    'Get Started': '🚀',
  };
  const emoji = subjectEmoji[source] ?? '📩';

  const when = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit',
  });
  const html = base(
    `New ${source} submission on rachnabuilds.com`,
    `
    ${heading(`${emoji} New lead — ${source}`)}
    ${subheading(`Submitted ${when} IST via rachnabuilds.com`)}
    ${infoBox([
      { label: 'Source', value: source },
      ...fields,
    ])}
    ${message ? quoteBox(message) : ''}
    ${adminCtaButton('View lead in admin', `${SITE_URL}${adminPath}`)}
    ${divider()}
    ${bodyText(`<span style="font-size:13px;color:#94A3B8;">Reply directly to the lead's email or manage them in your admin panel.</span>`)}
    `, 'this is an internal lead alert from rachnabuilds.com',
  );

  return sendEmail(ADMIN_EMAIL, `${emoji} New ${source} — rachnabuilds.com`, html);
}

/** Delivers the 50-point CRO checklist to the lead. The checklist is ONLY
 *  sent by email (no on-page unlock), so a fake address gets nothing, and
 *  opening the link inside proves the inbox is real. */
export async function sendCroChecklist(opts: {
  name: string | null; email: string; accessUrl: string;
}): Promise<{ ok: boolean; reason?: string }> {
  const firstName = (opts.name || '').trim().split(' ')[0];
  const subject = 'Your 50-point Shopify CRO checklist 📋';
  const sections = CHECKLIST.map(sec => `
    <p style="margin:22px 0 8px;font-size:15px;font-weight:800;color:#0F172A;">${esc(sec.category)}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${sec.items.map(item => `
      <tr>
        <td width="22" style="vertical-align:top;padding:4px 0;font-size:14px;color:#94A3B8;">☐</td>
        <td style="vertical-align:top;padding:4px 0;font-size:14px;color:#334155;line-height:1.55;">${esc(item)}</td>
      </tr>`).join('')}
    </table>`).join('');
  const html = base(
    subject,
    `
    ${heading(firstName ? `Here's your checklist, ${firstName}` : `Here's your checklist`)}
    ${bodyText('This is the same 50-point list we run on every Shopify store before we change anything. Go through it with your store open on your phone, since most shoppers will see it that way.')}
    ${bodyText('Prefer to tick items off and get a score? Open the interactive version:')}
    ${ctaButton('Open the Interactive Checklist', opts.accessUrl)}
    ${divider()}
    ${sections}
    ${divider()}
    ${bodyText(`Stuck on a few of these? Reply to this email with your store link and we'll tell you which ones to fix first.`)}
    `, 'you asked for the Shopify CRO checklist on rachnabuilds.com',
  );
  const result = await sendEmail(opts.email, subject, html);
  await logFunnelEmail(opts.email, 'cro_checklist', subject, result);
  return result;
}

/** Proposal accepted — sent to Rachna */
export async function notifyProposalAccepted(
  projectName: string,
  clientName: string,
  acceptedBy: string,
  adminProjectUrl: string,
): Promise<{ ok: boolean; reason?: string }> {
  const acceptedAt = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const html = base(
    `${clientName} has accepted the proposal for ${projectName}.`,
    `
    ${heading('Proposal accepted! 🎉')}
    ${subheading('Your client has reviewed and accepted the project proposal.')}
    ${bodyText(`${accentText(clientName)} has formally accepted the proposal for ${em(projectName)}. You can now move forward with sending the contract and scheduling the project kickoff.`)}
    ${infoBox([
      { label: 'Project', value: projectName },
      { label: 'Client', value: clientName },
      { label: 'Signed by', value: acceptedBy },
      { label: 'Accepted on', value: acceptedAt },
      { label: 'Next step', value: 'Send the contract' },
    ])}
    ${adminCtaButton('View Project & Send Contract', adminProjectUrl)}
    `,
  );

  return sendEmail(ADMIN_EMAIL, `✅ Proposal accepted — ${projectName}`, html);
}

/** Call booked — sent to Rachna (admin) */
export async function notifyCallBooked(opts: {
  name: string;
  email: string;
  whatsapp?: string | null;
  startTime: Date;
  meetLink?: string | null;
}): Promise<{ ok: boolean; reason?: string }> {
  const when = opts.startTime.toLocaleString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
  });
  const html = base(
    `${opts.name} just booked a call for ${when} IST`,
    `
    ${heading('📅 New call booked')}
    ${subheading(`${opts.name} scheduled a strategy call.`)}
    ${infoBox([
      { label: 'Name', value: opts.name },
      { label: 'Email', value: opts.email },
      ...(opts.whatsapp ? [{ label: 'WhatsApp', value: opts.whatsapp }] : []),
      { label: 'When', value: `${when} IST` },
      ...(opts.meetLink ? [{ label: 'Meet link', value: opts.meetLink }] : []),
    ])}
    ${adminCtaButton('View in Admin → Funnel Leads', `${SITE_URL}/admin/funnel-leads`)}
    `,
  );
  return sendEmail(ADMIN_EMAIL, `📅 Call booked — ${opts.name} (${when})`, html);
}

/** Call confirmation — sent to the lead */
export async function sendBookingConfirmationToLead(opts: {
  name: string;
  email: string;
  startTime: Date;
  meetLink?: string | null;
}): Promise<{ ok: boolean; reason?: string }> {
  const when = opts.startTime.toLocaleString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
  });
  const html = base(
    `Your call is confirmed for ${when} IST`,
    `
    ${heading('You’re confirmed! ✅')}
    ${subheading(`Your call with Rachna is booked for ${when} IST.`)}
    ${bodyText('A calendar invite with the Google Meet link has been sent to your email. Please join a few minutes early from a quiet, distraction-free spot.')}
    ${opts.meetLink ? ctaButton('Join the Meeting', opts.meetLink) : ''}
    `, 'you booked a call with Rachna Builds',
  );
  const subject = `Your call is confirmed — ${when} IST`;
  const result = await sendEmail(opts.email, subject, html);
  await logFunnelEmail(opts.email, 'confirmation', subject, result);
  return result;
}

/** Timed call reminders — sent to the lead by the cron */
export type ReminderKind = '12h' | '1h' | '30m' | 'live';

export async function sendCallReminderToLead(opts: {
  name: string;
  email: string;
  startTime: Date;
  meetLink?: string | null;
  kind: ReminderKind;
}): Promise<{ ok: boolean; reason?: string }> {
  const firstName = opts.name.split(' ')[0];
  const when = opts.startTime.toLocaleString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
  });
  const timeOnly = opts.startTime.toLocaleTimeString('en-IN', {
    hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
  });

  const copy: Record<ReminderKind, { subject: string; heading: string; body: string; cta: string }> = {
    '12h': {
      subject: `Tomorrow: your strategy call with Rachna — ${when} IST`,
      heading: `See you soon, ${firstName} 👋`,
      body: `Your Shopify conversion strategy call is coming up on <strong>${when} IST</strong>. Take 2 minutes today to note down your store's biggest conversion questions — we'll get through much more if you come prepared.`,
      cta: 'Add to your plan: join 2–3 min early',
    },
    '1h': {
      subject: `In 1 hour: your call with Rachna (${timeOnly} IST)`,
      heading: `Your call is in 1 hour, ${firstName}`,
      body: `We're on at <strong>${timeOnly} IST</strong>. Grab your Shopify analytics if you can, find a quiet spot, and keep this email handy — the meeting link is below.`,
      cta: 'Join the Meeting',
    },
    '30m': {
      subject: `30 minutes to go — ${timeOnly} IST`,
      heading: `30 minutes, ${firstName}!`,
      body: `Your strategy call starts at <strong>${timeOnly} IST</strong>. Time to wrap up what you're doing and get set up.`,
      cta: 'Join the Meeting',
    },
    live: {
      subject: `🔴 We're live — join your call now`,
      heading: `We're live, ${firstName}!`,
      body: `Rachna is on the call now waiting for you. Click below to join.`,
      cta: 'Join Now',
    },
  };

  const c = copy[opts.kind];
  const html = base(
    c.subject,
    `
    ${heading(c.heading)}
    ${bodyText(c.body)}
    ${opts.meetLink ? ctaButton(c.cta, opts.meetLink) : bodyText('Use the Google Meet link from your calendar invite to join.')}
    ${bodyText('Need to reschedule? Just reply to this email.')}
    `, 'you booked a call with Rachna Builds',
  );
  const result = await sendEmail(opts.email, c.subject, html);
  await logFunnelEmail(opts.email, opts.kind, c.subject, result);
  return result;
}

// ─── Funnel drop-off nudges (opt-in never watched/applied, watched but
//     stalled, applied but never booked) — sent by the funnel-nudges cron ───

export type NudgeKind = 'nudge_cold' | 'nudge_watched' | 'nudge_book';

/** Has this lead already received this nudge kind? Prevents duplicate sends. */
export async function hasSentKind(email: string, kind: string): Promise<boolean> {
  const existing = await prisma.funnelEmailLog.findFirst({
    where: { email: email.toLowerCase(), kind, ok: true },
    select: { id: true },
  });
  return !!existing;
}

/** Sent immediately when a Meta Instant Form lead is auto-synced.
 *  Connect-first model: Rachna reaches out personally on WhatsApp; the email
 *  confirms the request and offers a direct booking link for the impatient. */
export async function sendInstantFormWelcome(opts: {
  id: string; name: string; email: string;
}): Promise<{ ok: boolean; reason?: string }> {
  // One welcome per person, ever — a re-delivered or repeated form submission
  // must never send it twice.
  if (await hasSentKind(opts.email, 'instant_welcome')) return { ok: false, reason: 'already_sent' };
  const firstName = opts.name.split(' ')[0];
  const bookUrl = `${SITE_URL}/training/apply?lead=${opts.id}`;
  const subject = `${firstName}, your free store audit request is in ✅`;
  const html = base(
    subject,
    `
    ${heading(`Got it, ${firstName}!`)}
    ${bodyText('Thanks for requesting your <strong>free Shopify conversion audit</strong>. Rachna will personally message you shortly (WhatsApp, text or email) to understand your store and set up your audit — no sales team, no gatekeepers.')}
    ${bodyText('Don\'t want to wait? Pick a time for your call right now:')}
    ${ctaButton('Book My Audit Call', bookUrl)}
    ${bodyText('Questions in the meantime? Just reply to this email.')}
    `, 'you requested a free store audit from Rachna Builds',
  );
  const result = await sendEmail(opts.email, subject, html);
  await logFunnelEmail(opts.email, 'instant_welcome', subject, result);
  return result;
}

/** Sent by the StoreProof worker pipeline when a free-audit report is ready.
 *  Links to the PUBLIC blurred report page /report/<token>. */
export async function sendAuditReportReady(opts: {
  name: string; email: string; storeName: string; token: string; leadId?: string | null;
}): Promise<{ ok: boolean; reason?: string }> {
  const firstName = opts.name.split(' ')[0];
  const reportUrl = `${SITE_URL}/report/${opts.token}`;
  const subject = `${firstName}, your store audit is ready 🔍`;
  const html = base(
    subject,
    `
    ${heading(`Your store report is ready, ${firstName}`)}
    ${bodyText(`We went through <strong>${esc(opts.storeName)}</strong> the way a real shopper does — on a phone, from first visit to checkout — and the way Google and your ad platforms see it. Your report is ready:`)}
    ${ctaButton('Open My Store Report', reportUrl)}
    ${bodyText('Two findings are open for you right now. The three costing you the most are unlocked on a free 20-minute walkthrough call — we go through every issue on your store, live, and you leave knowing exactly what to fix first.')}
    ${bodyText('No pitch decks, no obligations — just your store, on screen, with someone who does this every day.')}
    `, 'you requested a free store audit from Rachna Builds',
  );
  const result = await sendEmail(opts.email, subject, html);
  await logFunnelEmail(opts.email, 'audit_ready', subject, result);
  return result;
}

export async function sendColdOptinNudge(opts: {
  id: string; name: string; email: string;
}): Promise<{ ok: boolean; reason?: string }> {
  const firstName = opts.name.split(' ')[0];
  const watchUrl = `${SITE_URL}/training/watch?lead=${opts.id}`;
  const subject = `${firstName}, your Shopify training is still waiting`;
  const html = base(
    subject,
    `
    ${heading(`Hey ${firstName} 👋`)}
    ${bodyText('You unlocked the free training on building a 2%+ converting Shopify store — but haven\'t watched it yet. It only takes about 12 minutes, and it walks through the exact audit → optimize → convert → grow system we use with clients.')}
    ${ctaButton('Watch the Training Now', watchUrl)}
    ${bodyText('No pressure if it\'s not the right time — just didn\'t want you to miss it.')}
    `, 'you signed up with Rachna Builds',
  );
  const result = await sendEmail(opts.email, subject, html);
  await logFunnelEmail(opts.email, 'nudge_cold', subject, result);
  return result;
}

export async function sendWatchedStalledNudge(opts: {
  id: string; name: string; email: string; watchedPct: number;
}): Promise<{ ok: boolean; reason?: string }> {
  const firstName = opts.name.split(' ')[0];
  const applyUrl = `${SITE_URL}/training/apply?lead=${opts.id}`;
  const subject = `${firstName}, you're most of the way through — one step left`;
  const html = base(
    subject,
    `
    ${heading(`You're ${opts.watchedPct}% through, ${firstName}`)}
    ${bodyText('You\'ve watched most of the training — nice. The next step is a free Shopify Conversion Audit: a real look at your store\'s conversion bottlenecks, plus a 1:1 strategy session to walk through what to fix first.')}
    ${ctaButton('Apply for Your Free Audit', applyUrl)}
    ${bodyText('Takes about 2 minutes, and we\'ll come to the call already familiar with your store.')}
    `, 'you signed up with Rachna Builds',
  );
  const result = await sendEmail(opts.email, subject, html);
  await logFunnelEmail(opts.email, 'nudge_watched', subject, result);
  return result;
}

export async function sendBookCallNudge(opts: {
  id: string; name: string; email: string;
}): Promise<{ ok: boolean; reason?: string }> {
  const firstName = opts.name.split(' ')[0];
  const bookUrl = `${SITE_URL}/training/apply?lead=${opts.id}`;
  const subject = `${firstName}, let's lock in your strategy call`;
  const html = base(
    subject,
    `
    ${heading(`Almost there, ${firstName}`)}
    ${bodyText('Your application for a free Shopify Conversion Audit is in — but you haven\'t picked a time for your strategy call yet. It takes 30 seconds to grab a slot, and the sooner we talk, the sooner we can start fixing what\'s costing you sales.')}
    ${ctaButton('Pick Your Call Time', bookUrl)}
    `, 'you signed up with Rachna Builds',
  );
  const result = await sendEmail(opts.email, subject, html);
  await logFunnelEmail(opts.email, 'nudge_book', subject, result);
  return result;
}
