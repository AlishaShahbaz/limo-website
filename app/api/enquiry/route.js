import { site } from '@/lib/site';

/* ============================================================================
   ENQUIRY -> EMAIL

   Every quote and contact form posts here, and this sends the details to
   site.email as a real email. The visitor's own mail app is never opened:
   a mailto: link loses most enquiries, because it depends on the visitor
   having a mail client set up and then actually pressing send.

   SETUP, ONE ENV VAR IN VERCEL:
     RESEND_API_KEY   from resend.com, Settings -> API Keys
   and optionally:
     ENQUIRY_FROM     the From address. Defaults to Resend's shared sender,
                      which can only deliver to the address that owns the
                      Resend account. Once bellcourtlimo.com is verified in
                      Resend, set this to something like
                      "Bellcourt Limo <booking@bellcourtlimo.com>".
     ENQUIRY_TO       override the destination. Defaults to site.email.

   No API key set means no email can be sent. The route says so plainly with
   a 503 and the form falls back to showing the address, rather than telling
   the visitor their message went somewhere it did not.
   ========================================================================= */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const FROM_FALLBACK = 'Bellcourt Limo <onboarding@resend.dev>';
const MAX = 4000;

const clean = (v) => (typeof v === 'string' ? v.trim().slice(0, MAX) : '');

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* A line only appears in the email if the visitor filled it in, so the
   message does not arrive padded with empty labels. */
function block(pairs) {
  return pairs
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#616366;font:600 12px system-ui;text-transform:uppercase;letter-spacing:.06em;vertical-align:top;white-space:nowrap">${escape(k)}</td><td style="padding:6px 0;color:#1A1C21;font:400 15px/1.5 system-ui">${escape(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('');
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, reason: 'bad_request' }, { status: 400 });
  }

  /* Honeypot. A real visitor never sees this field, so anything in it is a
     bot. Answer 200 so the bot believes it worked and does not retry. */
  if (clean(body.company)) return Response.json({ ok: true });

  const name = clean(body.name);
  const email = clean(body.email);
  const phone = clean(body.phone);
  const when = clean(body.when);
  const party = clean(body.party);
  const detail = clean(body.detail);
  const page = clean(body.page);

  if (!name) return Response.json({ ok: false, reason: 'name_required' }, { status: 422 });
  if (!email && !phone) {
    return Response.json({ ok: false, reason: 'contact_required' }, { status: 422 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return Response.json({ ok: false, reason: 'email_invalid' }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return Response.json({ ok: false, reason: 'not_configured' }, { status: 503 });
  }

  const to = process.env.ENQUIRY_TO || site.email;
  const from = process.env.ENQUIRY_FROM || FROM_FALLBACK;

  const rows = block([
    ['Name', name],
    ['Email', email],
    ['Phone', phone],
    ['When', when],
    ['Passengers', party],
    ['Details', detail],
    ['Sent from', page],
  ]);

  const html = `<!doctype html><html><body style="margin:0;background:#F6F3EC;padding:24px">
<table style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #E0DBD1;border-radius:12px;padding:24px;border-collapse:collapse">
<tr><td colspan="2" style="padding-bottom:16px;border-bottom:1px solid #E0DBD1">
<span style="font:700 18px system-ui;color:#1A1C21">New enquiry</span>
</td></tr>
${rows}
</table></body></html>`;

  const text = [
    `Name: ${name}`,
    email && `Email: ${email}`,
    phone && `Phone: ${phone}`,
    when && `When: ${when}`,
    party && `Passengers: ${party}`,
    detail && `Details: ${detail}`,
    page && `Sent from: ${page}`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Enquiry from ${name}${when ? ` - ${when}` : ''}`,
        html,
        text,
        /* So a reply in the inbox goes straight back to the customer. */
        ...(email ? { reply_to: email } : {}),
      }),
    });

    if (!res.ok) {
      const detailText = await res.text().catch(() => '');
      console.error('[enquiry] resend rejected', res.status, detailText.slice(0, 400));
      return Response.json({ ok: false, reason: 'send_failed' }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error('[enquiry] send threw', err);
    return Response.json({ ok: false, reason: 'send_failed' }, { status: 502 });
  }
}
