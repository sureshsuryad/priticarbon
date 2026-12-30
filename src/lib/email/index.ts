import { site } from "../site";

// Email via Resend's HTTP API (free tier is enough for Release 1).
// Without RESEND_API_KEY, emails are logged as "skipped" so nothing breaks.

export type EmailResult = { status: "sent" | "failed" | "skipped"; providerId?: string; error?: string };

export async function sendEmail(msg: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<EmailResult> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return { status: "skipped", error: "RESEND_API_KEY or EMAIL_FROM not set" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [msg.to],
        subject: msg.subject,
        text: msg.text,
        reply_to: msg.replyTo,
      }),
      signal: AbortSignal.timeout(8000),
    });
    const body = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!res.ok) return { status: "failed", error: body.message ?? `HTTP ${res.status}` };
    return { status: "sent", providerId: body.id };
  } catch (e) {
    return { status: "failed", error: e instanceof Error ? e.message : String(e) };
  }
}

/** Goes to whatever address was typed, so it never repeats the sender's own words: it could carry spam to strangers. */
export function confirmationEmail(reference: string, typeLabel: string) {
  return {
    subject: `We received your enquiry (${reference})`,
    text: [
      "Hello,",
      "",
      `Thank you for contacting ${site.name}. We have received your ${typeLabel.toLowerCase()} and a member of our team will review it.`,
      "",
      `Your reference: ${reference}`,
      "",
      "Please note: receiving or reviewing an enquiry is not a confirmation of project eligibility, registration, credit issuance or the availability of any carbon credits.",
      "",
      `— The ${site.name} team`,
      site.email,
    ].join("\n"),
  };
}

export function teamNotificationEmail(opts: {
  reference: string;
  typeLabel: string;
  name: string;
  email: string;
  organisation?: string;
  adminUrl: string;
}) {
  return {
    subject: `New ${opts.typeLabel.toLowerCase()}: ${opts.organisation ?? opts.name} (${opts.reference})`,
    text: [
      `A new ${opts.typeLabel.toLowerCase()} was submitted on the website.`,
      "",
      `Reference: ${opts.reference}`,
      `From: ${opts.name} <${opts.email}>`,
      opts.organisation ? `Organisation: ${opts.organisation}` : "",
      "",
      `Review it in the admin dashboard: ${opts.adminUrl}`,
    ]
      .filter((l) => l !== null)
      .join("\n"),
  };
}
