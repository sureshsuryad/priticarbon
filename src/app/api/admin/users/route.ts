import { eq } from "drizzle-orm";
import { error, guardAdmin, json, readJson, validationError } from "@/lib/api";
import { audit } from "@/lib/audit";
import { hashPassword } from "@/lib/auth/password";
import { getDb } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { userCreateSchema } from "@/lib/validation/admin";

/** POST /api/admin/users — add a team member (administrators only). */
export async function POST(request: Request) {
  const g = await guardAdmin(request, "admin");
  if (!g.ok) return g.response;
  const parsed = userCreateSchema.safeParse(await readJson(request));
  if (!parsed.success) return validationError(parsed.error);
  const db = await getDb();
  const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.email, parsed.data.email));
  if (existing) return error(422, "A team member with that email already exists.", { email: ["Already exists"] });
  const [row] = await db
    .insert(users)
    .values({ name: parsed.data.name, email: parsed.data.email, role: parsed.data.role, passwordHash: await hashPassword(parsed.data.password) })
    .returning({ id: users.id });
  await audit(db, { actorId: g.user.id, action: "user_created", entityType: "user", entityId: row!.id, details: { email: parsed.data.email, role: parsed.data.role } });
  return json({ id: row!.id }, { status: 201 });
}
