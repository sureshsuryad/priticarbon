// Database factory without `server-only`, so CLI scripts and tests can use it.
// App code should import from "@/lib/db" instead.
import { mkdirSync } from "node:fs";
import path from "node:path";
import { drizzle as drizzlePg, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

export type Database = NodePgDatabase<typeof schema>;

/**
 * Production / Neon: set DATABASE_URL (the pooled "-pooler" URL for the app).
 * Local development: leave it unset to use an embedded PGlite database
 * stored in .data/pglite (single process only; fine for `next dev`).
 */
export async function createDatabase(url = process.env.DATABASE_URL): Promise<{
  db: Database;
  pool?: Pool;
  close: () => Promise<void>;
}> {
  if (url) {
    const pool = new Pool({ connectionString: url, max: 10 });
    return { db: drizzlePg(pool, { schema }), pool, close: () => pool.end() };
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle: drizzlePglite } = await import("drizzle-orm/pglite");
  const dataDir = process.env.PGLITE_DIR ?? path.join(process.cwd(), ".data", "pglite");
  if (dataDir !== "memory://") mkdirSync(dataDir, { recursive: true });
  const client = dataDir === "memory://" ? new PGlite() : new PGlite(dataDir);
  // The query-builder API is identical; the cast lets app code use one type.
  const db = drizzlePglite(client, { schema }) as unknown as Database;
  return { db, close: () => client.close() };
}

export async function migrateDatabase(db: Database, usingPool: boolean) {
  const migrationsFolder = path.join(process.cwd(), "drizzle");
  if (usingPool) {
    const { migrate } = await import("drizzle-orm/node-postgres/migrator");
    await migrate(db, { migrationsFolder });
  } else {
    const { migrate } = await import("drizzle-orm/pglite/migrator");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await migrate(db as any, { migrationsFolder });
  }
}
