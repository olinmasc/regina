import { ConsultationBooking } from '@/types';

export interface NotificationResult {
  sent: boolean;
  channels: string[];
  note?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildPlainText(booking: ConsultationBooking): string {
  return [
    `New consultation request on Regina Pinto's website`,
    ``,
    `Service: ${booking.service}`,
    `Name: ${booking.name}`,
    `Email: ${booking.email}`,
    `Phone: ${booking.phone}`,
    `Preferred Date: ${booking.preferredDate}`,
    booking.notes ? `Message: ${booking.notes}` : `Message: (none)`,
    ``,
    `Submitted at: ${new Date(booking.createdAt).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
    })}`,
  ].join('\n');
}

function buildHtml(booking: ConsultationBooking): string {
  const submitted = new Date(booking.createdAt).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
  });
  return `
    <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 560px; margin: 0 auto; background: #FAF8F5; border: 1px solid #E6E1D9; border-radius: 16px; overflow: hidden;">
      <div style="background: #F5ECE8; padding: 20px 24px; border-bottom: 1px solid #E6E1D9;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #793F49; font-weight: 600;">New Website Inquiry</p>
        <h2 style="margin: 6px 0 0; font-family: Georgia, serif; font-size: 24px; color: #1F1F1F;">${escapeHtml(booking.service)}</h2>
      </div>
      <div style="padding: 24px; background: #FFFFFF; color: #1F1F1F;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #57534E; width: 130px;">Name</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(booking.name)}</td></tr>
          <tr><td style="padding: 6px 0; color: #57534E;">Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(booking.email)}" style="color: #793F49;">${escapeHtml(booking.email)}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #57534E;">Phone</td><td style="padding: 6px 0;">${escapeHtml(booking.phone)}</td></tr>
          <tr><td style="padding: 6px 0; color: #57534E;">Preferred date</td><td style="padding: 6px 0;">${escapeHtml(booking.preferredDate)}</td></tr>
          <tr><td style="padding: 6px 0; color: #57534E; vertical-align: top;">Message</td><td style="padding: 6px 0;">${escapeHtml(booking.notes || '(none)')}</td></tr>
        </table>
        <p style="margin: 20px 0 0; font-size: 12px; color: #57534E;">Received: ${escapeHtml(submitted)} IST · Reply directly to this email to reach ${escapeHtml(booking.name)}.</p>
      </div>
    </div>
  `;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = 6000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function notifyClientOfConsultation(
  booking: ConsultationBooking,
  origin?: string
): Promise<NotificationResult> {
  const notifyEmail =
    process.env.NOTIFY_EMAIL?.trim() || 'regina.imgc@gmail.com';
  const subject = `New Inquiry: ${booking.service} — ${booking.name}`;
  const plainText = buildPlainText(booking);
  const channels: string[] = [];
  const notes: string[] = [];

  // 1) Email delivery — Resend -> Web3Forms -> FormSubmit zero-key fallback
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  const disableFormSubmit = process.env.DISABLE_FORMSUBMIT === 'true';

  if (resendKey) {
    try {
      const from =
        process.env.NOTIFY_FROM_EMAIL?.trim() ||
        'Regina Pinto Website <onboarding@resend.dev>';
      const res = await fetchWithTimeout('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [notifyEmail],
          reply_to: booking.email,
          subject,
          text: plainText,
          html: buildHtml(booking),
        }),
      });
      if (res.ok) {
        channels.push('email (Resend)');
      } else {
        const body = await res.text().catch(() => '');
        console.warn('[notifications] Resend failed:', res.status, body);
        notes.push(`Resend returned ${res.status}`);
      }
    } catch (err) {
      console.warn('[notifications] Resend error:', err);
      notes.push('Resend unreachable');
    }
  } else if (web3formsKey) {
    try {
      const res = await fetchWithTimeout('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject,
          from_name: `${booking.name} (Regina Pinto Website)`,
          replyto: booking.email,
          name: booking.name,
          email: booking.email,
          phone: booking.phone,
          service: booking.service,
          preferred_date: booking.preferredDate,
          message: booking.notes || '(No extra message)',
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };
      if (res.ok && json.success) {
        channels.push('email (Web3Forms)');
      } else {
        console.warn('[notifications] Web3Forms failed:', res.status, json);
        notes.push(json.message || `Web3Forms returned ${res.status}`);
      }
    } catch (err) {
      console.warn('[notifications] Web3Forms error:', err);
      notes.push('Web3Forms unreachable');
    }
  } else if (!disableFormSubmit) {
    try {
      const referer = origin || 'https://reginapinto.vercel.app';
      const res = await fetchWithTimeout(
        `https://formsubmit.co/ajax/${encodeURIComponent(notifyEmail)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Origin: referer,
            Referer: referer,
          },
          body: JSON.stringify({
            _subject: subject,
            _replyto: booking.email,
            _template: 'table',
            _captcha: 'false',
            Name: booking.name,
            Email: booking.email,
            Phone: booking.phone,
            Service: booking.service,
            'Preferred Date': booking.preferredDate,
            Message: booking.notes || '(none)',
          }),
        }
      );
      const json = (await res.json().catch(() => ({}))) as {
        success?: string | boolean;
        message?: string;
      };
      if (res.ok && (json.success === true || json.success === 'true')) {
        channels.push('email (FormSubmit)');
      } else {
        console.warn('[notifications] FormSubmit notice:', res.status, json);
        if (json.message) notes.push(json.message);
      }
    } catch (err) {
      console.warn('[notifications] FormSubmit error:', err);
      notes.push('Email fallback unreachable');
    }
  }

  // 2) Optional instant phone push / webhook (ntfy.sh, Discord, Slack, Zapier, Make)
  const webhookUrl = process.env.NOTIFY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const isNtfy = webhookUrl.includes('ntfy.sh');
      const res = await fetchWithTimeout(webhookUrl, {
        method: 'POST',
        headers: isNtfy
          ? {
              Title: subject,
              Priority: 'high',
              Tags: 'sparkles,envelope',
            }
          : { 'Content-Type': 'application/json' },
        body: isNtfy
          ? plainText
          : JSON.stringify({
              text: `${subject}\n${plainText}`,
              content: `${subject}\n${plainText}`,
              booking,
            }),
      });
      if (res.ok) {
        channels.push(isNtfy ? 'push (ntfy)' : 'webhook');
      } else {
        notes.push(`Webhook returned ${res.status}`);
      }
    } catch (err) {
      console.warn('[notifications] Webhook error:', err);
      notes.push('Webhook unreachable');
    }
  }

  return {
    sent: channels.length > 0,
    channels,
    note: notes.length > 0 ? notes.join('; ') : undefined,
  };
}
