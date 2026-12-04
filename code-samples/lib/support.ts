import { z } from "zod";

/** Support form: shared by the page (client validation) and the API route (authoritative). */
export const SUPPORT_TOPICS = ["bug", "account", "gift", "idea", "other"] as const;
export type SupportTopic = (typeof SUPPORT_TOPICS)[number];

/** Messages one person may send per 24 hours (per account, per e-mail address and per IP). */
export const SUPPORT_DAILY_LIMIT = 3;

export const SupportSchema = z.object({
  name: z.string().trim().max(100).optional().default(""),
  email: z.string().trim().toLowerCase().email().max(254),
  topic: z.enum(SUPPORT_TOPICS),
  message: z.string().trim().min(10).max(4000),
  page: z.string().trim().max(500).optional().default(""),
  /** honeypot: real users never see or fill this field */
  website: z.string().max(500).optional().default(""),
});
export type SupportInput = z.infer<typeof SupportSchema>;

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Strip CR/LF so user input can never inject extra e-mail headers via the subject. */
export function headerSafe(s: string, max = 120): string {
  return s.replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

export function supportEmailHtml(t: SupportInput & { userId?: string | null; locale?: string; id: string }): string {
  const row = (k: string, v: string) =>
    `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:6px 0;color:#0c1322">${escapeHtml(v)}</td></tr>`;
  return `<div style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;max-width:620px">
<h2 style="margin:0 0 12px;font-size:18px;color:#0c1322">New IWish support message</h2>
<table style="font-size:14px;border-collapse:collapse">
${row("Topic", t.topic)}${row("From", t.name ? `${t.name} <${t.email}>` : t.email)}${row("Account", t.userId ?? "not signed in")}${row("Language", t.locale ?? "")}${row("Page", t.page || "")}${row("Ticket", t.id)}
</table>
<div style="margin-top:16px;padding:14px 16px;border-radius:12px;background:#f6f7f9;font-size:14px;line-height:1.6;color:#0c1322;white-space:pre-wrap">${escapeHtml(t.message)}</div>
<p style="margin-top:14px;font-size:12px;color:#9aa1ae">Reply to this e-mail to answer the user directly.</p>
</div>`;
}
