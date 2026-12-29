import { guardAdmin, json, readJson, validationError } from "@/lib/api";
import { audit } from "@/lib/audit";
import { getDb } from "@/lib/db";
import { settings } from "@/lib/db/schema";
import { settingsSchema } from "@/lib/validation/admin";

/** PUT /api/admin/settings — administrators only. */
export async function PUT(request: Request) {
  const g = await guardAdmin(request, "admin");
  if (!g.ok) return g.response;
  const parsed = settingsSchema.safeParse(await readJson(request));
  if (!parsed.success) return validationError(parsed.error);
  const db = await getDb();
  for (const [key, value] of Object.entries(parsed.data)) {
    await db.insert(settings).values({ key, value }).onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: new Date() } });
  }
  await audit(db, { actorId: g.user.id, action: "settings_updated", details: parsed.data });
  return json({ ok: true });
}
