import { describe, expect, it } from "vitest";
import { firstIndication, QUESTIONS } from "../src/lib/project-check";

const best = { activity: "land", started: "no", income: "no", rights: "clear", records: "have" };

describe("firstIndication", () => {
  it("asks five questions", () => expect(QUESTIONS).toHaveLength(5));
  it("waits for every answer", () => {
    expect(firstIndication({ ...best, records: "" })).toBeNull();
    expect(firstIndication({})).toBeNull();
  });
  it("raises no points when no answer is a concern", () => expect(firstIndication(best)).toMatchObject({ level: "promising", points: [] }));
  it("lists what to settle", () => {
    const r = firstIndication({ ...best, rights: "shared", records: "can" })!;
    expect(r.level).toBe("settle");
    expect(r.points).toHaveLength(2);
  });
  it("says so when one answer can stop a project", () => expect(firstIndication({ ...best, started: "long" })!.level).toBe("difficult"));
  it("never promises eligibility, credits or money", () => {
    const words = JSON.stringify([QUESTIONS, firstIndication(best), firstIndication({ ...best, income: "yes" }), firstIndication({ ...best, rights: "shared" })]);
    expect(words).not.toMatch(/\b(eligible|qualif\w*|approved project|guarantee\w*|you will (get|receive|earn))\b/i);
  });
});
