import "server-only";
import { and, count, desc, eq, ilike, inArray, or, sql, type SQL } from "drizzle-orm";
import { LEAD_STATUSES, LEAD_TYPES, OPEN_LEAD_STATUSES, PROJECT_STATUSES, type LeadStatus, type LeadType } from "./constants";
import { getDb } from "./db";
import { auditLogs, contacts, leads, organisations, projects, users } from "./db/schema";

export const PAGE_SIZE = 25;

export type LeadFilters = { type?: string; status?: string; q?: string; page?: number };

export async function listLeads(filters: LeadFilters) {
  const db = await getDb();
  const where: SQL[] = [];
  if (filters.type && (LEAD_TYPES as readonly string[]).includes(filters.type)) where.push(eq(leads.type, filters.type as LeadType));
  if (filters.status === "open") where.push(inArray(leads.status, OPEN_LEAD_STATUSES));
  else if (filters.status && (LEAD_STATUSES as readonly string[]).includes(filters.status))
    where.push(eq(leads.status, filters.status as LeadStatus));
  if (filters.q) {
    const q = `%${filters.q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`;
    where.push(or(ilike(leads.reference, q), ilike(contacts.name, q), ilike(contacts.email, q), ilike(organisations.name, q), ilike(leads.subject, q))!);
  }
  const page = Math.max(1, filters.page ?? 1);
  const condition = where.length ? and(...where) : undefined;

  const rows = await db
    .select({
      id: leads.id,
      reference: leads.reference,
      type: leads.type,
      status: leads.status,
      subject: leads.subject,
      createdAt: leads.createdAt,
      contactName: contacts.name,
      contactEmail: contacts.email,
      organisation: organisations.name,
      assignedTo: users.name,
    })
    .from(leads)
    .innerJoin(contacts, eq(contacts.id, leads.contactId))
    .leftJoin(organisations, eq(organisations.id, leads.organisationId))
    .leftJoin(users, eq(users.id, leads.assignedToId))
    .where(condition)
    .orderBy(desc(leads.createdAt))
    .limit(PAGE_SIZE + 1)
    .offset((page - 1) * PAGE_SIZE);

  return { rows: rows.slice(0, PAGE_SIZE), page, hasMore: rows.length > PAGE_SIZE };
}

export async function getLead(id: string) {
  const db = await getDb();
  return db.query.leads.findFirst({
    where: eq(leads.id, id),
    with: {
      contact: true,
      organisation: true,
      assignedTo: { columns: { id: true, name: true } },
      buyerRequirement: true,
      supplierSubmission: true,
      project: true,
      documents: { orderBy: (d, { asc }) => [asc(d.createdAt)] },
      notes: { with: { author: { columns: { name: true } } }, orderBy: (n, { desc }) => [desc(n.createdAt)] },
    },
  });
}

export async function dashboardStats() {
  const db = await getDb();
  const [byType, byStatus, projectCount, recent] = await Promise.all([
    db.select({ type: leads.type, n: count() }).from(leads).groupBy(leads.type),
    db.select({ status: leads.status, n: count() }).from(leads).groupBy(leads.status),
    db.select({ n: count() }).from(projects),
    db
      .select({ id: auditLogs.id, action: auditLogs.action, entityType: auditLogs.entityType, entityId: auditLogs.entityId, details: auditLogs.details, createdAt: auditLogs.createdAt, actor: users.name })
      .from(auditLogs)
      .leftJoin(users, eq(users.id, auditLogs.actorId))
      .where(sql`${auditLogs.action} <> 'login_failed'`)
      .orderBy(desc(auditLogs.createdAt))
      .limit(8),
  ]);
  const typeCount = (t: LeadType) => byType.find((r) => r.type === t)?.n ?? 0;
  const statusCount = (s: LeadStatus) => byStatus.find((r) => r.status === s)?.n ?? 0;
  return {
    total: byType.reduce((n, r) => n + r.n, 0),
    newCount: statusCount("new"),
    awaitingFollowUp: OPEN_LEAD_STATUSES.filter((s) => s !== "new").reduce((n, s) => n + statusCount(s), 0),
    projects: projectCount[0]?.n ?? 0,
    buyers: typeCount("buyer"),
    suppliers: typeCount("supplier"),
    byType: LEAD_TYPES.map((t) => ({ type: t, n: typeCount(t) })),
    recent,
  };
}

export async function listProjects(status?: string) {
  const db = await getDb();
  const valid = status && (PROJECT_STATUSES as readonly string[]).includes(status);
  return db.query.projects.findMany({
    where: valid ? (p, { eq }) => eq(p.status, status as (typeof PROJECT_STATUSES)[number]) : undefined,
    with: { organisation: { columns: { name: true } }, lead: { columns: { reference: true } } },
    orderBy: (p, { desc }) => [desc(p.createdAt)],
    limit: 200,
  });
}

export async function listTeam() {
  const db = await getDb();
  return db
    .select({ id: users.id, name: users.name, email: users.email, role: users.role, active: users.active, lastLoginAt: users.lastLoginAt, createdAt: users.createdAt })
    .from(users)
    .orderBy(users.name);
}
