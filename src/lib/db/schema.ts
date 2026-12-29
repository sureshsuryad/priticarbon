import { relations, sql } from "drizzle-orm";
import {
  bigint,
  boolean,
  date,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import {
  ARTICLE_STATUSES,
  LEAD_STATUSES,
  LEAD_TYPES,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  SUPPLIER_CREDIT_STATUSES,
  USER_ROLES,
} from "../constants";

export const userRole = pgEnum("user_role", USER_ROLES);
export const leadType = pgEnum("lead_type", LEAD_TYPES);
export const leadStatus = pgEnum("lead_status", LEAD_STATUSES);
export const projectStatus = pgEnum("project_status", PROJECT_STATUSES);
export const projectCategory = pgEnum("project_category", PROJECT_CATEGORIES);
export const supplierCreditStatus = pgEnum("supplier_credit_status", SUPPLIER_CREDIT_STATUSES);
export const articleStatus = pgEnum("article_status", ARTICLE_STATUSES);

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: userRole("role").notNull().default("staff"),
  active: boolean("active").notNull().default(true),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  ...timestamps,
});

export const sessions = pgTable(
  "sessions",
  {
    // SHA-256 of the cookie token; the raw token is never stored.
    id: text("id").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

// ---------------------------------------------------------------------------
// Who contacted us
// ---------------------------------------------------------------------------

export const organisations = pgTable(
  "organisations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    /** lower(trim(name)), used to match repeat enquiries from one organisation. */
    nameKey: text("name_key").notNull().unique(),
    country: text("country"),
    industry: text("industry"),
    size: text("size"),
    ...timestamps,
  },
);

export const contacts = pgTable("contacts", {
  id: uuid("id").primaryKey().defaultRandom(),
  organisationId: uuid("organisation_id").references(() => organisations.id, {
    onDelete: "set null",
  }),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  jobTitle: text("job_title"),
  ...timestamps,
});

// ---------------------------------------------------------------------------
// Enquiries
// ---------------------------------------------------------------------------

export const leads = pgTable(
  "leads",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    reference: text("reference").notNull().unique(),
    type: leadType("type").notNull(),
    status: leadStatus("status").notNull().default("new"),
    contactId: uuid("contact_id")
      .notNull()
      .references(() => contacts.id),
    organisationId: uuid("organisation_id").references(() => organisations.id),
    assignedToId: uuid("assigned_to_id").references(() => users.id, { onDelete: "set null" }),
    subject: text("subject"),
    message: text("message"),
    /** Every field the visitor submitted, exactly as validated. */
    submittedData: jsonb("submitted_data").notNull().$type<Record<string, unknown>>(),
    source: text("source"),
    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
    ipHash: text("ip_hash"),
    userAgent: text("user_agent"),
    ...timestamps,
  },
  (t) => [
    index("leads_type_status_idx").on(t.type, t.status),
    index("leads_created_idx").on(t.createdAt),
    index("leads_ip_hash_idx").on(t.ipHash, t.createdAt),
  ],
);

/** Follow-up history: internal notes, status changes and assignments. */
export const leadNotes = pgTable(
  "lead_notes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    leadId: uuid("lead_id")
      .notNull()
      .references(() => leads.id, { onDelete: "cascade" }),
    authorId: uuid("author_id").references(() => users.id, { onDelete: "set null" }),
    kind: text("kind", { enum: ["note", "status", "assignment"] }).notNull(),
    body: text("body").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("lead_notes_lead_idx").on(t.leadId)],
);

export const buyerRequirements = pgTable("buyer_requirements", {
  id: uuid("id").primaryKey().defaultRandom(),
  leadId: uuid("lead_id")
    .notNull()
    .unique()
    .references(() => leads.id, { onDelete: "cascade" }),
  intendedUse: text("intended_use").notNull(),
  preferredStandard: text("preferred_standard"),
  projectCategories: text("project_categories").array().notNull().default(sql`'{}'::text[]`),
  vintagePreference: text("vintage_preference"),
  /** Requested volume in tCO2e. A requirement, not a holding. */
  requiredVolume: integer("required_volume").notNull(),
  deliveryPreference: text("delivery_preference"),
  budgetRange: text("budget_range"),
  ...timestamps,
});

export const supplierSubmissions = pgTable("supplier_submissions", {
  id: uuid("id").primaryKey().defaultRandom(),
  leadId: uuid("lead_id")
    .notNull()
    .unique()
    .references(() => leads.id, { onDelete: "cascade" }),
  projectId: uuid("project_id").references(() => projects.id, { onDelete: "set null" }),
  projectLocation: text("project_location").notNull(),
  projectType: projectCategory("project_type").notNull(),
  registry: text("registry"),
  registryProjectId: text("registry_project_id"),
  /** As reported by the supplier. Not verified by Priti Carbon. */
  creditStatus: supplierCreditStatus("credit_status").notNull(),
  vintage: text("vintage"),
  /** Only meaningful when the supplier reports issued credits. */
  reportedAvailableQuantity: integer("reported_available_quantity"),
  askingPricePerTonne: numeric("asking_price_per_tonne", { precision: 12, scale: 2 }),
  askingPriceCurrency: text("asking_price_currency"),
  /** Public display requires review AND supplier permission. */
  publicDisplayPermitted: boolean("public_display_permitted").notNull().default(false),
  ...timestamps,
});

// ---------------------------------------------------------------------------
// Carbon projects
// ---------------------------------------------------------------------------

export const projects = pgTable(
  "projects",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    leadId: uuid("lead_id").references(() => leads.id, { onDelete: "set null" }),
    organisationId: uuid("organisation_id").references(() => organisations.id),
    name: text("name").notNull(),
    location: text("location").notNull(),
    country: text("country"),
    category: projectCategory("category").notNull(),
    status: projectStatus("status").notNull().default("potential"),
    landOwnership: text("land_ownership"),
    implementationStatus: text("implementation_status"),
    monitoringData: text("monitoring_data"),
    existingProgramme: text("existing_programme"),
    registryProjectId: text("registry_project_id"),
    // Quantities are deliberately separate. Never merge them into one field.
    estimatedAnnualReductions: integer("estimated_annual_reductions"),
    verifiedReductions: integer("verified_reductions"),
    creditsIssued: integer("credits_issued"),
    creditsTransferred: integer("credits_transferred"),
    creditsRetired: integer("credits_retired"),
    ...timestamps,
  },
  (t) => [index("projects_status_idx").on(t.status)],
);

export const projectDocuments = pgTable(
  "project_documents",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    leadId: uuid("lead_id")
      .notNull()
      .references(() => leads.id, { onDelete: "cascade" }),
    projectId: uuid("project_id").references(() => projects.id, { onDelete: "set null" }),
    originalName: text("original_name").notNull(),
    storageKey: text("storage_key").notNull().unique(),
    contentType: text("content_type").notNull(),
    sizeBytes: bigint("size_bytes", { mode: "number" }).notNull(),
    sha256: text("sha256").notNull(),
    reviewStatus: text("review_status", { enum: ["pending", "reviewed", "rejected"] })
      .notNull()
      .default("pending"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("project_documents_lead_idx").on(t.leadId)],
);

export const projectMilestones = pgTable("project_milestones", {
  id: uuid("id").primaryKey().defaultRandom(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projects.id, { onDelete: "cascade" }),
  status: projectStatus("status").notNull(),
  note: text("note"),
  achievedOn: date("achieved_on"),
  createdById: uuid("created_by_id").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

// ---------------------------------------------------------------------------
// Knowledge Centre
// ---------------------------------------------------------------------------

export type SourceLink = { title: string; url: string };

export const articles = pgTable(
  "articles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    summary: text("summary").notNull(),
    body: text("body").notNull(),
    category: text("category").notNull().default("Explainer"),
    status: articleStatus("status").notNull().default("draft"),
    isRegulatory: boolean("is_regulatory").notNull().default(false),
    sources: jsonb("sources").notNull().$type<SourceLink[]>().default([]),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    lastReviewedAt: date("last_reviewed_at"),
    authorId: uuid("author_id").references(() => users.id, { onDelete: "set null" }),
    ...timestamps,
  },
  (t) => [index("articles_status_published_idx").on(t.status, t.publishedAt)],
);

// ---------------------------------------------------------------------------
// Logs
// ---------------------------------------------------------------------------

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    actorId: uuid("actor_id").references(() => users.id, { onDelete: "set null" }),
    action: text("action").notNull(),
    entityType: text("entity_type"),
    entityId: text("entity_id"),
    details: jsonb("details").$type<Record<string, unknown>>(),
    ipHash: text("ip_hash"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("audit_logs_created_idx").on(t.createdAt),
    index("audit_logs_action_idx").on(t.action, t.createdAt),
  ],
);

export const emailLogs = pgTable("email_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  leadId: uuid("lead_id").references(() => leads.id, { onDelete: "set null" }),
  to: text("to").notNull(),
  subject: text("subject").notNull(),
  template: text("template").notNull(),
  status: text("status", { enum: ["sent", "failed", "skipped"] }).notNull(),
  providerId: text("provider_id"),
  error: text("error"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Key/value settings editable from the admin Settings screen. */
export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

// ---------------------------------------------------------------------------
// Relations
// ---------------------------------------------------------------------------

export const leadsRelations = relations(leads, ({ one, many }) => ({
  contact: one(contacts, { fields: [leads.contactId], references: [contacts.id] }),
  organisation: one(organisations, {
    fields: [leads.organisationId],
    references: [organisations.id],
  }),
  assignedTo: one(users, { fields: [leads.assignedToId], references: [users.id] }),
  notes: many(leadNotes),
  documents: many(projectDocuments),
  buyerRequirement: one(buyerRequirements),
  supplierSubmission: one(supplierSubmissions),
  project: one(projects),
}));

export const leadNotesRelations = relations(leadNotes, ({ one }) => ({
  lead: one(leads, { fields: [leadNotes.leadId], references: [leads.id] }),
  author: one(users, { fields: [leadNotes.authorId], references: [users.id] }),
}));

export const contactsRelations = relations(contacts, ({ one }) => ({
  organisation: one(organisations, {
    fields: [contacts.organisationId],
    references: [organisations.id],
  }),
}));

export const buyerRequirementsRelations = relations(buyerRequirements, ({ one }) => ({
  lead: one(leads, { fields: [buyerRequirements.leadId], references: [leads.id] }),
}));

export const supplierSubmissionsRelations = relations(supplierSubmissions, ({ one }) => ({
  lead: one(leads, { fields: [supplierSubmissions.leadId], references: [leads.id] }),
}));

export const projectsRelations = relations(projects, ({ one, many }) => ({
  lead: one(leads, { fields: [projects.leadId], references: [leads.id] }),
  organisation: one(organisations, {
    fields: [projects.organisationId],
    references: [organisations.id],
  }),
  milestones: many(projectMilestones),
  documents: many(projectDocuments),
}));

export const projectDocumentsRelations = relations(projectDocuments, ({ one }) => ({
  lead: one(leads, { fields: [projectDocuments.leadId], references: [leads.id] }),
  project: one(projects, { fields: [projectDocuments.projectId], references: [projects.id] }),
}));

export const projectMilestonesRelations = relations(projectMilestones, ({ one }) => ({
  project: one(projects, { fields: [projectMilestones.projectId], references: [projects.id] }),
  createdBy: one(users, { fields: [projectMilestones.createdById], references: [users.id] }),
}));

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  actor: one(users, { fields: [auditLogs.actorId], references: [users.id] }),
}));

export const articlesRelations = relations(articles, ({ one }) => ({
  author: one(users, { fields: [articles.authorId], references: [users.id] }),
}));
