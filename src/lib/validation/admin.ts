import { z } from "zod";
import { LEAD_STATUSES, PROJECT_STATUSES, USER_ROLES } from "../constants";

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(1).max(200),
});

export const leadUpdateSchema = z
  .object({
    status: z.enum(LEAD_STATUSES).optional(),
    assignedToId: z.uuid().nullable().optional(),
  })
  .refine((d) => d.status !== undefined || d.assignedToId !== undefined, "Nothing to update");

export const leadNoteSchema = z.object({ body: z.string().trim().min(1).max(5000) });

const optionalCount = z.union([z.null(), z.coerce.number().int().nonnegative().max(1_000_000_000)]).optional();

export const projectUpdateSchema = z.object({
  status: z.enum(PROJECT_STATUSES).optional(),
  statusNote: z.string().trim().max(1000).optional(),
  name: z.string().trim().min(1).max(200).optional(),
  registryProjectId: z.string().trim().max(100).nullable().optional(),
  estimatedAnnualReductions: optionalCount,
  verifiedReductions: optionalCount,
  creditsIssued: optionalCount,
  creditsTransferred: optionalCount,
  creditsRetired: optionalCount,
});

const slug = z
  .string()
  .trim()
  .min(3)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens");

export const articleSchema = z.object({
  title: z.string().trim().min(3).max(200),
  slug,
  summary: z.string().trim().min(10).max(400),
  body: z.string().trim().min(20).max(100_000),
  category: z.string().trim().min(2).max(60).default("Explainer"),
  isRegulatory: z.boolean().default(false),
  sources: z
    .array(z.object({ title: z.string().trim().min(1).max(200), url: z.url({ protocol: /^https?$/ }) }))
    .max(20)
    .default([]),
  lastReviewedAt: z.iso.date().nullable().optional(),
  status: z.enum(["draft", "published"]).default("draft"),
});

export const userCreateSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().toLowerCase().pipe(z.email()),
  role: z.enum(USER_ROLES),
  password: z.string().min(12, "Use at least 12 characters").max(200),
});

export const userUpdateSchema = z.object({
  role: z.enum(USER_ROLES).optional(),
  active: z.boolean().optional(),
  password: z.string().min(12).max(200).optional(),
});

export const settingsSchema = z.object({
  notificationEmail: z.union([z.literal(""), z.string().trim().toLowerCase().pipe(z.email())]),
});
