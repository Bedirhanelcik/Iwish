import { describe, expect, it } from "vitest";
import { isValidPushEndpoint, priceDropPercent, urlBase64ToUint8Array } from "@/lib/push-shared";

describe("priceDropPercent", () => {
  it("computes a rounded percentage for real drops", () => {
    expect(priceDropPercent(150, 119)).toBe(21);
    expect(priceDropPercent(100, 50)).toBe(50);
  });
  it("never reports less than 1% for a real drop", () => {
    expect(priceDropPercent(1000, 999.9)).toBe(1);
  });
  it("is 0 when the price did not fall or input is invalid", () => {
    expect(priceDropPercent(100, 100)).toBe(0);
    expect(priceDropPercent(100, 120)).toBe(0);
    expect(priceDropPercent(0, 10)).toBe(0);
    expect(priceDropPercent(Number.NaN, 10)).toBe(0);
    expect(priceDropPercent(100, -5)).toBe(0);
  });
});

describe("urlBase64ToUint8Array", () => {
  it("decodes base64url without padding", () => {
    // "hello?" -> base64 aGVsbG8/ -> base64url aGVsbG8_
    expect(Array.from(urlBase64ToUint8Array("aGVsbG8_"))).toEqual([104, 101, 108, 108, 111, 63]);
    expect(Array.from(urlBase64ToUint8Array("aGk"))).toEqual([104, 105]);
  });
  it("decodes a 65-byte VAPID public key", () => {
    const key = "BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuBkr3qBUYIHBQFLXYp5Nksh8U";
    expect(urlBase64ToUint8Array(key).length).toBe(65);
  });
});

describe("isValidPushEndpoint", () => {
  it("accepts real push services", () => {
    expect(isValidPushEndpoint("https://fcm.googleapis.com/fcm/send/abc")).toBe(true);
    expect(isValidPushEndpoint("https://updates.push.services.mozilla.com/wpush/v2/x")).toBe(true);
    expect(isValidPushEndpoint("https://web.push.apple.com/QAbc")).toBe(true);
  });
  it("rejects non-https, local and malformed endpoints", () => {
    expect(isValidPushEndpoint("http://fcm.googleapis.com/x")).toBe(false);
    expect(isValidPushEndpoint("https://localhost/x")).toBe(false);
    expect(isValidPushEndpoint("https://127.0.0.1/x")).toBe(false);
    expect(isValidPushEndpoint("https://[::1]/x")).toBe(false);
    expect(isValidPushEndpoint("https://printer.local/x")).toBe(false);
    expect(isValidPushEndpoint("not a url")).toBe(false);
    expect(isValidPushEndpoint(42)).toBe(false);
    expect(isValidPushEndpoint("https://a.com/" + "x".repeat(1000))).toBe(false);
  });
});
