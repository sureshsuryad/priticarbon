// Usage: npm run admin:create -- --email you@company.com --name "Your Name"
// The password is read from ADMIN_PASSWORD, or a strong one is generated and printed once.
import { randomBytes } from "node:crypto";
import { parseArgs } from "node:util";
import { eq } from "drizzle-orm";
import { hashPassword } from "../src/lib/auth/password";
import { createDatabase } from "../src/lib/db/client";
import { users } from "../src/lib/db/schema";

async function main() {
  const { values } = parseArgs({ options: { email: { type: "string" }, name: { type: "string" }, role: { type: "string", default: "admin" } } });
  const email = values.email?.trim().toLowerCase();
  if (!email || !values.name) throw new Error('Usage: npm run admin:create -- --email you@company.com --name "Your Name"');
  const role = values.role === "staff" ? "staff" : "admin";
  const password = process.env.ADMIN_PASSWORD ?? randomBytes(15).toString("base64url");
  if (password.length < 12) throw new Error("ADMIN_PASSWORD must be at least 12 characters.");

  const { db, close } = await createDatabase();
  const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.email, email));
  if (existing) {
    await db.update(users).set({ passwordHash: await hashPassword(password), active: true, role }).where(eq(users.id, existing.id));
    console.log(`Updated ${email} (${role}).`);
  } else {
    await db.insert(users).values({ email, name: values.name, role, passwordHash: await hashPassword(password) });
    console.log(`Created ${email} (${role}).`);
  }
  if (!process.env.ADMIN_PASSWORD) console.log(`Password: ${password}\nStore it in a password manager; it will not be shown again.`);
  await close();
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
