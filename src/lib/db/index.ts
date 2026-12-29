import "server-only";
import { io } from "next/cache";
import { createDatabase, type Database } from "./client";

export * as schema from "./schema";
export type { Database };

// One connection pool per server instance (survives hot reloads in dev).
const globalForDb = globalThis as unknown as { __pcDb?: Promise<Database> };

async function init(): Promise<Database> {
  const { db, pool } = await createDatabase();
  if (pool && process.env.VERCEL) {
    // Lets Vercel Fluid compute close idle connections before suspending.
    const { attachDatabasePool } = await import("@vercel/functions");
    attachDatabasePool(pool);
  }
  return db;
}

/**
 * Database access is request-time IO. `io()` tells Next.js (Cache Components)
 * not to run it while prerendering the static shell; during a request it
 * resolves immediately. Render components that call this inside <Suspense>.
 */
export async function getDb(): Promise<Database> {
  await io();
  globalForDb.__pcDb ??= init();
  return globalForDb.__pcDb;
}
