import { and, count, eq, ne } from "drizzle-orm";
import { error, guardAdmin, json, readJson, validationError } from "@/lib/api";
import { audit } from "@/lib/audit";
import { hashPassword } from "@/lib/auth/password";
import { deleteUserSessions } from "@/lib/auth/sessions";
import { getDb } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { userUpdateSchema } from "@/lib/validation/admin";

/** PATCH /api/admin/users/:id — change role, deactivate, or reset password (administrators only). */
export async function PATCH(request: Request, ctx: RouteContext<"/api/admin/users/[id]">) {
  const g = await guardAdmin(request, "admin");
  if (!g.ok) return g.response;
  const { id } = await ctx.params;
  const parsed = userUpdateSchema.safeParse(await readJson(request));
  if (!parsed.success) return validationError(parsed.error);
  const d = parsed.data;
  const db = await getDb();

  const demoting = d.role === "staff" || d.active === false;
  if (demoting) {
    const [{ n }] = await db
      .select({ n: count() })
      .from(users)
      .where(and(eq(users.role, "admin"), eq(users.active, true), ne(users.id, id)));
    if (n === 0) return error(422, "There must always be at least one active administrator.");
  }

  const changes: Partial<typeof users.$inferInsert> = {};
  if (d.role) changes.role = d.role;
  if (d.active !== undefined) changes.active = d.active;
  if (d.password) changes.passwordHash = await hashPassword(d.password);
  const [row] = await db.update(users).set(changes).where(eq(users.id, id)).returning({ email: users.email });
  if (!row) return error(404, "User not found.");
  // Sign the user out everywhere when access is reduced or the password changes.
  if (d.active === false || d.password || d.role === "staff") await deleteUserSessions(db, id);
  await audit(db, {
    actorId: g.user.id,
    action: "user_updated",
    entityType: "user",
    entityId: id,
    details: { email: row.email, role: d.role, active: d.active, passwordReset: Boolean(d.password) },
  });
  return json({ ok: true });
}
