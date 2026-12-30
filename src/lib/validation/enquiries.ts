import { z } from "zod";
import {
  BUYER_INTENDED_USES,
  COMPANY_SIZES,
  CORPORATE_REQUIREMENTS,
  IMPLEMENTATION_STATUSES,
  LAND_OWNERSHIP_STATUSES,
  PROJECT_CATEGORIES,
  SUPPLIER_CREDIT_STATUSES,
} from "../constants";

// Shared by the browser forms (React Hook Form) and the API routes.
// The server always re-validates: client validation is only for usability.

const text = (max: number) => z.string().trim().max(max, `Must be ${max} characters or fewer`);
const required = (label: string, max = 200) =>
  text(max).min(1, `${label} is required`);
const optional = (max = 500) => text(max).optional().or(z.literal("")).transform((v) => v || undefined);

const contactFields = {
  name: required("Name", 120),
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address")).pipe(z.string().max(200)),
  phone: optional(40),
  consent: z.literal(true, { error: "Please agree so we can respond to your enquiry" }),
  // Hidden field that people never see. spamProblem() checks it on the server.
  website: text(500).optional(),
};

export const generalEnquirySchema = z.object({
  ...contactFields,
  organisation: optional(200),
  subject: required("Subject", 200),
  message: required("Message", 5000),
});

export const corporateEnquirySchema = z.object({
  ...contactFields,
  organisation: required("Company name", 200),
  industry: required("Industry", 120),
  country: required("Country", 100),
  companySize: z.enum(COMPANY_SIZES, { error: "Select a company size" }),
  requirement: z.enum(CORPORATE_REQUIREMENTS, { error: "Select your main requirement" }),
  message: optional(5000),
});

export const projectEnquirySchema = z.object({
  ...contactFields,
  organisation: required("Project owner or organisation", 200),
  projectName: optional(200),
  location: required("Project location", 300),
  country: required("Country", 100),
  category: z.enum(PROJECT_CATEGORIES, { error: "Select a project category" }),
  landOwnership: z.enum(LAND_OWNERSHIP_STATUSES, { error: "Select an ownership status" }),
  implementationStatus: z.enum(IMPLEMENTATION_STATUSES, { error: "Select an implementation status" }),
  monitoringData: optional(2000),
  existingProgramme: optional(300),
  estimatedAnnualReductions: z
    .union([z.literal(""), z.coerce.number().int().positive().max(100_000_000)])
    .optional()
    .transform((v) => (v === "" || v === undefined ? undefined : v)),
  message: optional(5000),
});

export const buyerEnquirySchema = z.object({
  ...contactFields,
  organisation: required("Buyer organisation", 200),
  country: required("Country", 100),
  intendedUse: z.enum(BUYER_INTENDED_USES, { error: "Select the intended use" }),
  preferredStandard: optional(200),
  projectCategories: z.array(z.enum(PROJECT_CATEGORIES)).max(PROJECT_CATEGORIES.length).default([]),
  vintagePreference: optional(100),
  requiredVolume: z.coerce
    .number({ error: "Enter the volume in tonnes" })
    .int("Whole tonnes only")
    .positive("Enter a volume greater than zero")
    .max(100_000_000),
  deliveryPreference: optional(300),
  budgetRange: optional(100),
  message: optional(5000),
});

export const supplierEnquirySchema = z
  .object({
    ...contactFields,
    organisation: required("Supplier or project developer name", 200),
    projectLocation: required("Project location", 300),
    projectType: z.enum(PROJECT_CATEGORIES, { error: "Select a project type" }),
    registry: optional(200),
    registryProjectId: optional(100),
    creditStatus: z.enum(SUPPLIER_CREDIT_STATUSES, { error: "Select the credit status" }),
    vintage: optional(100),
    availableQuantity: z
      .union([z.literal(""), z.coerce.number().int().positive().max(100_000_000)])
      .optional()
      .transform((v) => (v === "" || v === undefined ? undefined : v)),
    askingPrice: z
      .union([z.literal(""), z.coerce.number().positive().max(1_000_000)])
      .optional()
      .transform((v) => (v === "" || v === undefined ? undefined : v)),
    askingPriceCurrency: z.enum(["INR", "USD", "EUR"]).default("USD"),
    message: optional(5000),
  })
  .refine(
    (d) =>
      d.availableQuantity === undefined ||
      d.creditStatus === "issued_available" ||
      d.creditStatus === "issued_partially_sold",
    {
      path: ["availableQuantity"],
      message: "Only enter an available quantity for credits that have been issued",
    },
  );

export type GeneralEnquiry = z.output<typeof generalEnquirySchema>;
export type CorporateEnquiry = z.output<typeof corporateEnquirySchema>;
export type ProjectEnquiry = z.output<typeof projectEnquirySchema>;
export type BuyerEnquiry = z.output<typeof buyerEnquirySchema>;
export type SupplierEnquiry = z.output<typeof supplierEnquirySchema>;

/** Seconds a human needs at minimum to fill in a form. */
const MIN_FILL_SECONDS = 3;

/**
 * Why a submission looks automated, or null when it looks fine. The time is measured on the visitor's own
 * device, so a wrong clock can't matter. Always say it was not sent: real people get caught here too.
 */
export function spamProblem({ website, elapsedMs }: { website?: unknown; elapsedMs?: unknown }): string | null {
  if (website) return "Your message was not sent, because a hidden spam check was filled in, often by a browser or password manager. Please turn off autofill and try again, or email us.";
  if (typeof elapsedMs !== "number") return "Your message was not sent. Please reload the page and try again.";
  if (elapsedMs < MIN_FILL_SECONDS * 1000) return "That was very quick, so our spam check stopped it. Please wait a few seconds, then send it again.";
  return null;
}
