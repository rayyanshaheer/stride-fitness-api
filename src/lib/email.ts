import { env } from '../config/env';

export async function sendEmail(to: string, subject: string, _html: string) {
  if (!env.RESEND_API_KEY) {
    console.info(`[EMAIL SKIPPED] To: ${to}, Subject: ${subject}`);
    return;
  }

  // Resend integration — install `resend` package when ready
  console.info(`[EMAIL] Sending to ${to}: ${subject}`);
  // const resend = new Resend(env.RESEND_API_KEY);
  // await resend.emails.send({ from: env.FROM_EMAIL!, to, subject, html });
}
