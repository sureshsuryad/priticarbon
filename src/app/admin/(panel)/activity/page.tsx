import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import { AdminPageHeader, DataTable } from "@/components/admin/ui";
import { describeAudit } from "@/lib/audit-labels";
import { requireUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { auditLogs, users } from "@/lib/db/schema";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Activity log" };

export default async function ActivityPage() {
  await requireUser();
  const db = await getDb();
  const rows = await db
    .select({ id: auditLogs.id, action: auditLogs.action, details: auditLogs.details, createdAt: auditLogs.createdAt, actor: users.name, entityType: auditLogs.entityType })
    .from(auditLogs)
    .leftJoin(users, eq(users.id, auditLogs.actorId))
    .orderBy(desc(auditLogs.createdAt))
    .limit(200);
  return (
    <div className="space-y-6">
      <AdminPageHeader title="Activity log" description="The latest 200 important admin actions, including sign-ins and document downloads." />
      <DataTable head={["When", "Who", "What"]} empty={rows.length === 0}>
        {rows.map((r) => (
          <tr key={r.id}>
            <td className="whitespace-nowrap text-muted">{formatDateTime(r.createdAt)}</td>
            <td className="font-semibold">{r.actor ?? (r.action === "login_failed" ? "Unknown" : "System")}</td>
            <td className={r.action === "login_failed" ? "text-danger" : ""}>{describeAudit(r.action, r.details)}</td>
          </tr>
        ))}
      </DataTable>
    </div>
  );
}
