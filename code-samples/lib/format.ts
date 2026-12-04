export const CURRENCIES = ["USD", "EUR", "GBP", "TRY", "INR", "AED", "SAR", "TWD", "HKD", "CNY", "JPY", "CAD", "AUD", "MXN"];

export function formatPrice(
  amount: number | string | null | undefined,
  currency: string | null | undefined,
  locale = "en"
): string {
  if (amount === null || amount === undefined || amount === "") return "";
  const n = typeof amount === "number" ? amount : Number(amount);
  if (!Number.isFinite(n)) return String(amount);
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: (currency || "USD").toUpperCase(),
      maximumFractionDigits: n % 1 === 0 ? 0 : 2,
    }).format(n);
  } catch {
    return `${n.toFixed(2)} ${currency ?? ""}`.trim();
  }
}

/** Parse "1.299,90", "1,299.90", "$1299" ... into a number. */
export function parsePrice(raw: string | number | null | undefined): number | null {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === "number") return Number.isFinite(raw) ? raw : null;
  // Take the FIRST well-formed number, ignoring currency text and duplicated values
  // (scraped strings like "2.129,00 TL2.129,00TL" or "T 132,05 TL139 TL").
  // Mirrors public.iwish_parse_price() in supabase/migrations/0001_iwish_schema.sql.
  const m = raw.match(/\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|\d+(?:[.,]\d{1,2})?/);
  if (!m) return null;
  let s = m[0];
  if (/^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(s)) s = s.replace(/\./g, "").replace(",", "."); // 1.299,00
  else if (/^\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/.test(s)) s = s.replace(/,/g, ""); // 1,299.00
  else s = s.replace(",", "."); // 249,99 / 1299.90
  const n = Number(s);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null;
}

export function timeAgo(date: string | Date, locale = "en"): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const diff = (d.getTime() - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, secs] of units) {
    if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
  }
  return rtf.format(Math.round(diff), "second");
}

export function formatDate(date: string | null | undefined, locale = "en"): string {
  if (!date) return "";
  const d = new Date(date.length === 10 ? date + "T00:00:00" : date);
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(d);
}

export function daysUntil(date: string): number {
  const d = new Date(date + "T00:00:00");
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.round((d.getTime() - now.getTime()) / 86400000);
}

/** Unicode-safe slug: "Doğum Günü 🎂" -> "dogum-gunu-a1b2c" */
export function makeSlug(title: string): string {
  const map: Record<string, string> = { ı: "i", İ: "i", ş: "s", Ş: "s", ğ: "g", Ğ: "g", ç: "c", Ç: "c", ö: "o", Ö: "o", ü: "u", Ü: "u" };
  const base = title
    .replace(/[ıİşŞğĞçÇöÖüÜ]/g, (c) => map[c] ?? c)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const rand = Math.random().toString(36).slice(2, 7);
  return base ? `${base}-${rand}` : `list-${rand}`;
}

export function normalizeUsername(v: string): string {
  return v.toLowerCase().replace(/[^a-z0-9_.]/g, "").slice(0, 20);
}

export function displayName(p: { full_name?: string | null; username?: string | null } | null | undefined): string {
  return p?.full_name || (p?.username ? `@${p.username}` : "IWish user");
}

export function faviconUrl(domain: string | null | undefined) {
  return domain ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64` : "";
}

const IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
export function validateImage(file: File, maxMB: number): "type" | "size" | null {
  if (!IMAGE_TYPES.includes(file.type)) return "type";
  if (file.size > maxMB * 1024 * 1024) return "size";
  return null;
}
