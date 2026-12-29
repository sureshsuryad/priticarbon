import { describe, expect, it } from "vitest";
import { checkFiles } from "../src/lib/storage/files";
import { buyerEnquirySchema, generalEnquirySchema, supplierEnquirySchema } from "../src/lib/validation/enquiries";
import { articleSchema, projectUpdateSchema } from "../src/lib/validation/admin";
import { contact } from "./helpers";

describe("enquiry validation", () => {
  it("normalises email and requires consent", () => {
    const ok = generalEnquirySchema.parse({ ...contact, subject: "Hi", message: "Hello" });
    expect(ok.email).toBe("asha@example.com");
    expect(generalEnquirySchema.safeParse({ ...contact, consent: false, subject: "Hi", message: "x" }).success).toBe(false);
  });

  it("rejects a filled honeypot", () => {
    expect(generalEnquirySchema.safeParse({ ...contact, website: "spam.example", subject: "a", message: "b" }).success).toBe(false);
  });

  it("coerces buyer volume and rejects zero", () => {
    const base = { ...contact, organisation: "Acme", country: "India", intendedUse: "net_zero_commitment" };
    expect(buyerEnquirySchema.parse({ ...base, requiredVolume: "5000" }).requiredVolume).toBe(5000);
    expect(buyerEnquirySchema.safeParse({ ...base, requiredVolume: "0" }).success).toBe(false);
  });

  it("only accepts an available quantity for issued credits", () => {
    const base = { ...contact, organisation: "Dev Co", projectLocation: "Kerala", projectType: "forestry" };
    const r = supplierEnquirySchema.safeParse({ ...base, creditStatus: "not_yet_registered", availableQuantity: "1000" });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0]?.path).toEqual(["availableQuantity"]);
    expect(supplierEnquirySchema.safeParse({ ...base, creditStatus: "issued_available", availableQuantity: "1000" }).success).toBe(true);
  });

  it("validates article slugs and source URLs", () => {
    const a = { title: "Title", slug: "a-good-slug", summary: "A summary long enough", body: "Body text that is long enough." };
    expect(articleSchema.safeParse(a).success).toBe(true);
    expect(articleSchema.safeParse({ ...a, slug: "Bad Slug" }).success).toBe(false);
    expect(articleSchema.safeParse({ ...a, sources: [{ title: "x", url: "javascript:alert(1)" }] }).success).toBe(false);
  });

  it("keeps project quantities as separate nullable numbers", () => {
    expect(projectUpdateSchema.parse({ creditsIssued: null, verifiedReductions: "12" })).toEqual({ creditsIssued: null, verifiedReductions: 12 });
  });
});

describe("file checks", () => {
  const pdf = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31]);
  it("accepts a real PDF", () => {
    const r = checkFiles([{ name: "report.pdf", bytes: pdf }]);
    expect(r.ok).toBe(true);
  });
  it("rejects a disguised file and disallowed types", () => {
    expect(checkFiles([{ name: "report.pdf", bytes: new Uint8Array([0x4d, 0x5a, 0x90, 0]) }]).ok).toBe(false);
    expect(checkFiles([{ name: "run.exe", bytes: pdf }]).ok).toBe(false);
    expect(checkFiles([{ name: "page.html", bytes: new TextEncoder().encode("<script>") }]).ok).toBe(false);
  });
  it("sanitises names and enforces limits", () => {
    const r = checkFiles([{ name: "../../etc/pass wd.pdf", bytes: pdf }]);
    expect(r.ok && r.files[0]!.name).toBe("pass wd.pdf");
    expect(checkFiles(Array.from({ length: 6 }, (_, i) => ({ name: `${i}.pdf`, bytes: pdf }))).ok).toBe(false);
    expect(checkFiles([{ name: "big.pdf", bytes: new Uint8Array(5 * 1024 * 1024).fill(0x25) }]).ok).toBe(false);
  });
});
