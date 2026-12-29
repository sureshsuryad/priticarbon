import { and, count, eq, gt } from "drizzle-orm";
import { cookies } from "next/headers";
import { error, json, readJson, validationError } from "@/lib/api";
import { audit } from "@/lib/audit";
import { sessionCookieOptions } from "@/lib/auth";
import { burnPasswordCheck, verifyPassword } from "@/lib/auth/password";
import { createSession, SESSION_COOKIE } from "@/lib/auth/sessions";
import { getDb } from "@/lib/db";
import { auditLogs, users } from "@/lib/db/schema";
import { clientIp, hashIp, isSameOrigin } from "@/lib/security";
import { loginSchema } from "@/lib/validation/admin";

const MAX_FAILURES = 5;
const WINDOW_MINUTES = 15;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return error(403, "Cross-site request blocked.");
  const parsed = loginSchema.safeParse(await readJson(request));
  if (!parsed.success) return validationError(parsed.error);
  const { email, password } = parsed.data;

  const db = await getDb();
  const ipHash = hashIp(clientIp(request.headers));

  // Brute-force protection: limit failed attempts per IP.
  const since = new Date(Date.now() - WINDOW_MINUTES * 60_000);
  if (ipHash) {
    const [row] = await db
      .select({ n: count() })
      .from(auditLogs)
      .where(and(eq(auditLogs.action, "login_failed"), eq(auditLogs.ipHash, ipHash), gt(auditLogs.createdAt, since)));
    if ((row?.n ?? 0) >= MAX_FAILURES) return error(429, "Too many failed attempts. Try again in 15 minutes.");
  }

  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  const ok = user && user.active ? await verifyPassword(password, user.passwordHash) : (await burnPasswordCheck(password), false);
  if (!ok || !user) {
    await audit(db, { action: "login_failed", details: { email }, ipHash });
    return error(401, "Incorrect email or password.");
  }

  const { token, expiresAt } = await createSession(db, user.id);
  await db.update(users).set({ lastLoginAt: new Date() }).where(eq(users.id, user.id));
  await audit(db, { actorId: user.id, action: "login", entityType: "user", entityId: user.id, ipHash });
  (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions(expiresAt));
  return json({ ok: true });
}
