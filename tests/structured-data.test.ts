import { afterEach, describe, expect, it, vi } from "vitest";

const load = async (env: Record<string, string>) => {
  vi.resetModules();
  for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
  return import("../src/lib/structured-data");
};
afterEach(() => vi.unstubAllEnvs());

const details = { NEXT_PUBLIC_COMPANY_LEGAL_NAME: "Test Company", NEXT_PUBLIC_CONTACT_EMAIL: "test@example.org" };
const published = { slug: "a", title: "A", summary: "S", publishedAt: new Date("2027-01-02"), lastReviewedAt: null };

describe("structured data", () => {
  it("leaves out company details that are blank", async () => {
    const text = JSON.stringify((await load({ SAMPLE_DETAILS: "" })).websiteGraph());
    expect(text).not.toMatch(/legalName|email|telephone|address|sameAs|\[Company/);
  });
  it("leaves out company details and articles while sample details show", async () => {
    const m = await load({ SAMPLE_DETAILS: "1", ...details });
    expect(JSON.stringify(m.websiteGraph())).not.toMatch(/legalName|email|Sample/);
    expect(m.article(published)).toBeNull();
  });
  it("includes real details once they are set", async () => {
    const m = await load({ SAMPLE_DETAILS: "", ...details });
    expect(m.websiteGraph()["@graph"][0]).toMatchObject({ legalName: "Test Company", email: "test@example.org" });
    expect(m.article(published)).toMatchObject({ "@type": "Article", datePublished: "2027-01-02T00:00:00.000Z" });
  });
});
