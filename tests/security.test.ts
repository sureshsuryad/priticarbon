import { afterEach, describe, expect, it, vi } from "vitest";
import { hashIp } from "../src/lib/security";
import { spamProblem } from "../src/lib/validation/enquiries";

afterEach(() => vi.unstubAllEnvs());

describe("spamProblem", () => {
  it("lets a normal visitor through, whatever their clock says", () => {
    expect(spamProblem({ website: "", elapsedMs: 30_000 })).toBeNull();
  });
  it("tells a very fast sender to try again instead of pretending it was sent", () => {
    expect(spamProblem({ website: "", elapsedMs: 200 })).toMatch(/send it again/i);
  });
  it("tells someone whose browser filled the hidden field", () => {
    expect(spamProblem({ website: "https://example.com", elapsedMs: 30_000 })).toMatch(/not sent/i);
  });
  it("refuses a submission with no timing", () => {
    expect(spamProblem({})).toMatch(/reload/i);
  });
});

describe("hashIp", () => {
  it("uses the session secret when the separate salt is left blank", () => {
    vi.stubEnv("IP_HASH_SALT", "");
    vi.stubEnv("SESSION_SECRET", "one");
    const first = hashIp("203.0.113.7");
    vi.stubEnv("SESSION_SECRET", "two");
    expect(hashIp("203.0.113.7")).not.toBe(first);
  });
  it("refuses to use the public fallback with a real database", () => {
    vi.stubEnv("IP_HASH_SALT", "");
    vi.stubEnv("SESSION_SECRET", "");
    vi.stubEnv("DATABASE_URL", "postgres://example");
    expect(() => hashIp("203.0.113.7")).toThrow(/SESSION_SECRET/);
  });
});
