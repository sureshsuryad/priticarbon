import type { Database } from "./db/client";
import { auditLogs } from "./db/schema";

export async function audit(
  db: Database,
  entry: {
    actorId?: string | null;
    action: string;
    entityType?: string;
    entityId?: string;
    details?: Record<string, unknown>;
    ipHash?: string | null;
  },
) {
  await db.insert(auditLogs).values({
    actorId: entry.actorId ?? null,
    action: entry.action,
    entityType: entry.entityType,
    entityId: entry.entityId,
    details: entry.details,
    ipHash: entry.ipHash ?? null,
  });
}
