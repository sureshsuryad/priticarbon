import { describe, expect, it } from "vitest";
import { site } from "../src/lib/site";
import { whatsappDigits } from "../src/lib/phone";

describe("whatsappDigits", () => {
  it("keeps only the digits of an international number", () => expect(whatsappDigits("+91 11111 11111")).toBe("911111111111"));
  it("is empty without a country code, or for the sample number", () => {
    expect(whatsappDigits("11111 11111")).toBe("");
    expect(whatsappDigits(undefined)).toBe("");
  });
  it("hides WhatsApp until a real number is set", () => expect(site.whatsapp).toBe(""));
});
