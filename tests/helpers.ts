import { createDatabase, migrateDatabase, type Database } from "../src/lib/db/client";

export async function testDb(): Promise<{ db: Database; close: () => Promise<void> }> {
  process.env.PGLITE_DIR = "memory://";
  const { db, close } = await createDatabase("");
  await migrateDatabase(db, false);
  return { db, close };
}

export const contact = { name: "Asha Rao", email: "Asha@Example.com", phone: "", consent: true as const, website: "", startedAt: 0 };
