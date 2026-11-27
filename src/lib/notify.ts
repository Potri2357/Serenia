import { appendEmailLog } from "@/lib/storage";

interface SendEmailParams {
  to: string;
  subject: string;
  text: string;
  html?: string;
}

export async function sendEmail({ to, subject, text, html }: SendEmailParams) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "Serenia Reiki <hello@serenia.in>";

  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          subject,
          text,
          html: html ?? `<p>${text.replace(/\n/g, "<br/>")}</p>`,
        }),
      });

      if (res.ok) {
        await appendEmailLog({ to, subject, body: text, provider: "resend" });
        return { ok: true, provider: "resend" as const };
      }
    } catch {
      // Fall through to local log so request never crashes
    }
  }

  // Local / dev fallback
  await appendEmailLog({ to, subject, body: text, provider: "local-log" });
  return { ok: true, provider: "local-log" as const };
}
