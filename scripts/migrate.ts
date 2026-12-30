import { ipSalt } from "../src/lib/security";
import { createDatabase, migrateDatabase } from "../src/lib/db/client";

async function main() {
  ipSalt(); // stop here, with a clear message, if the secret is missing
  // Use the direct connection for migrations when available (Neon).
  const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  const { db, pool, close } = await createDatabase(url);
  await migrateDatabase(db, Boolean(pool));
  await close();
  console.log(`Migrations applied (${url ? "Postgres" : "local PGlite"}).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
