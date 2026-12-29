import type { Metadata } from "next";
import { desc, eq } from "drizzle-orm";
import { CheckCircle2, XCircle } from "lucide-react";
import { SettingsForm } from "@/components/admin/team-forms";
import { AdminPageHeader, DataTable, Panel } from "@/components/admin/ui";
import { Badge } from "@/components/ui/badge";
import { requireUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { emailLogs, settings } from "@/lib/db/schema";
import { site } from "@/lib/site";
import { storageMode } from "@/lib/storage";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireUser();
  const db = await getDb();
  const [[notification], emails] = await Promise.all([
    db.select({ value: settings.value }).from(settings).where(eq(settings.key, "notificationEmail")),
    db.select().from(emailLogs).orderBy(desc(emailLogs.createdAt)).limit(20),
  ]);
  const storage = storageMode();
  const checks = [
    { label: "Database", ok: Boolean(process.env.DATABASE_URL), detail: process.env.DATABASE_URL ? "Postgres (DATABASE_URL)" : "Local embedded database — development only" },
    { label: "Email (Resend)", ok: Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM), detail: process.env.RESEND_API_KEY ? `Sending from ${process.env.EMAIL_FROM ?? "—"}` : "Not configured — emails are logged as skipped" },
    { label: "Document storage", ok: storage === "s3", detail: storage === "s3" ? "S3-compatible private bucket" : storage === "local" ? "Local disk — development only" : "Not configured — uploads are disabled" },
    { label: "Site URL", ok: !site.url.includes("localhost"), detail: site.url },
    { label: "Company details", ok: !site.legalName.startsWith("["), detail: site.legalName },
    { label: "Session secret", ok: Boolean(process.env.SESSION_SECRET), detail: process.env.SESSION_SECRET ? "Set" : "Not set — set SESSION_SECRET (used to salt IP hashes)" },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader title="Settings" />
      <Panel title="Launch readiness">
        <ul className="space-y-3">
          {checks.map((c) => (
            <li key={c.label} className="flex items-start gap-3 text-sm">
              {c.ok ? <CheckCircle2 aria-hidden className="size-5 shrink-0 text-secondary" /> : <XCircle aria-hidden className="size-5 shrink-0 text-warning" />}
              <span><strong>{c.label}</strong> <span className="text-muted">— {c.detail}</span></span>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title="Notifications">
        {user.role === "admin" ? (
          <SettingsForm notificationEmail={notification?.value ?? process.env.NOTIFICATION_EMAIL ?? ""} />
        ) : (
          <p className="text-sm text-muted">Notifications go to {notification?.value || process.env.NOTIFICATION_EMAIL || "nobody yet"}. Only administrators can change this.</p>
        )}
      </Panel>
      <section className="space-y-3">
        <h2 className="text-lg font-bold">Recent emails</h2>
        <DataTable head={["When", "To", "Subject", "Status"]} empty={emails.length === 0}>
          {emails.map((e) => (
            <tr key={e.id}>
              <td className="whitespace-nowrap text-muted">{formatDateTime(e.createdAt)}</td>
              <td>{e.to}</td>
              <td>{e.subject}</td>
              <td title={e.error ?? ""}><Badge tone={e.status === "sent" ? "green" : e.status === "failed" ? "red" : "neutral"} className="capitalize">{e.status}</Badge></td>
            </tr>
          ))}
        </DataTable>
      </section>
    </div>
  );
}
