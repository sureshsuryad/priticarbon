import { eq } from "drizzle-orm";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "../src/lib/auth/password";
import { createSession, deleteSession, findSessionUser } from "../src/lib/auth/sessions";
import type { Database } from "../src/lib/db/client";
import { sessions, users } from "../src/lib/db/schema";
import { sha256Hex } from "../src/lib/security";
import { testDb } from "./helpers";

let db: Database;
let close: () => Promise<void>;
let userId: string;

beforeAll(async () => {
  ({ db, close } = await testDb());
  const [u] = await db.insert(users).values({ email: "a@example.com", name: "Admin", role: "admin", passwordHash: await hashPassword("correct horse battery") }).returning();
  userId = u!.id;
});
afterAll(() => close());

describe("auth", () => {
  it("hashes passwords", async () => {
    const [u] = await db.select().from(users).where(eq(users.id, userId));
    expect(await verifyPassword("correct horse battery", u!.passwordHash)).toBe(true);
    expect(await verifyPassword("wrong", u!.passwordHash)).toBe(false);
  });

  it("stores only a hash of the session token", async () => {
    const { token } = await createSession(db, userId);
    const rows = await db.select().from(sessions);
    expect(rows.some((r) => r.id === token)).toBe(false);
    expect(rows.some((r) => r.id === sha256Hex(token))).toBe(true);
    expect((await findSessionUser(db, token))?.email).toBe("a@example.com");
    await deleteSession(db, token);
    expect(await findSessionUser(db, token)).toBeNull();
  });

  it("rejects expired sessions and deactivated users", async () => {
    const { token } = await createSession(db, userId);
    await db.update(sessions).set({ expiresAt: new Date(Date.now() - 1000) }).where(eq(sessions.id, sha256Hex(token)));
    expect(await findSessionUser(db, token)).toBeNull();

    const fresh = await createSession(db, userId);
    await db.update(users).set({ active: false }).where(eq(users.id, userId));
    expect(await findSessionUser(db, fresh.token)).toBeNull();
  });
});
