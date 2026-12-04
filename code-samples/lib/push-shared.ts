/** Pure helpers shared by the browser and the server (unit-tested in tests/push.test.ts). */

/** Whole-number percentage a price fell by; 0 when it did not fall or the input is invalid. */
export function priceDropPercent(oldPrice: number, newPrice: number): number {
  if (!Number.isFinite(oldPrice) || !Number.isFinite(newPrice) || oldPrice <= 0 || newPrice >= oldPrice || newPrice < 0) return 0;
  return Math.max(1, Math.round(((oldPrice - newPrice) / oldPrice) * 100));
}

/** VAPID public keys are base64url; PushManager.subscribe wants raw bytes. */
export function urlBase64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const b64 = (base64 + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = typeof atob === "function" ? atob(b64) : Buffer.from(b64, "base64").toString("binary");
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

/** Only accept push endpoints served over https by a real push service (no internal hosts). */
export function isValidPushEndpoint(endpoint: unknown): endpoint is string {
  if (typeof endpoint !== "string" || endpoint.length > 1000) return false;
  try {
    const u = new URL(endpoint);
    if (u.protocol !== "https:") return false;
    const h = u.hostname.toLowerCase();
    if (h === "localhost" || h.endsWith(".local") || /^[\d.]+$/.test(h) || h.includes(":")) return false;
    return true;
  } catch {
    return false;
  }
}
