// Shared enums and labels. Used by the database schema, validation and UI.

export const LEAD_TYPES = ["general", "corporate", "project", "buyer", "supplier"] as const;
export type LeadType = (typeof LEAD_TYPES)[number];

export const LEAD_TYPE_LABELS: Record<LeadType, string> = {
  general: "General enquiry",
  corporate: "Corporate services",
  project: "Project development",
  buyer: "Buyer requirement",
  supplier: "Supplier submission",
};

// Lead lifecycle from the blueprint.
export const LEAD_STATUSES = [
  "new",
  "under_review",
  "not_qualified",
  "contact_requested",
  "in_discussion",
  "opportunity",
  "proposal",
  "won",
  "lost",
  "on_hold",
] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  under_review: "Under review",
  not_qualified: "Not qualified",
  contact_requested: "Contact requested",
  in_discussion: "In discussion",
  opportunity: "Opportunity identified",
  proposal: "Proposal / next steps",
  won: "Won",
  lost: "Lost",
  on_hold: "On hold",
};

/** Statuses that still need someone from the team to act. */
export const OPEN_LEAD_STATUSES: LeadStatus[] = [
  "new",
  "under_review",
  "contact_requested",
  "in_discussion",
];

// Carbon project status, kept distinct at every stage (blueprint section 4).
export const PROJECT_STATUSES = [
  "potential",
  "feasibility_review",
  "under_development",
  "submitted_for_validation",
  "validated",
  "registered",
  "verified",
  "credits_issued",
  "retired",
] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  potential: "Potential project",
  feasibility_review: "Under feasibility review",
  under_development: "Under development",
  submitted_for_validation: "Submitted for validation",
  validated: "Validated",
  registered: "Registered",
  verified: "Verified",
  credits_issued: "Credits issued",
  retired: "Retired",
};

export const PROJECT_STATUS_MEANINGS: Record<ProjectStatus, string> = {
  potential: "Submitted for preliminary review",
  feasibility_review: "Information is being assessed",
  under_development: "Development work is underway",
  submitted_for_validation: "Submitted to the relevant independent body",
  validated: "Validation completed under the applicable programme",
  registered: "Accepted into the relevant programme or registry",
  verified: "Reported results independently verified",
  credits_issued: "Credits formally issued by the relevant programme",
  retired: "Credits retired in the relevant registry",
};

export const PROJECT_CATEGORIES = [
  "agriculture",
  "renewable_energy",
  "forestry",
  "waste",
  "industry",
  "energy_efficiency",
  "blue_carbon",
  "other",
] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  agriculture: "Agriculture",
  renewable_energy: "Renewable energy",
  forestry: "Forestry & land use",
  waste: "Waste management",
  industry: "Industrial processes",
  energy_efficiency: "Energy efficiency",
  blue_carbon: "Blue carbon (coastal & marine)",
  other: "Other",
};

/** Credit status a supplier can report. Never treated as verified by Priti Carbon. */
export const SUPPLIER_CREDIT_STATUSES = [
  "not_yet_registered",
  "registered_not_issued",
  "issued_available",
  "issued_partially_sold",
  "unsure",
] as const;
export type SupplierCreditStatus = (typeof SUPPLIER_CREDIT_STATUSES)[number];

export const SUPPLIER_CREDIT_STATUS_LABELS: Record<SupplierCreditStatus, string> = {
  not_yet_registered: "Project not yet registered",
  registered_not_issued: "Registered, credits not yet issued",
  issued_available: "Credits issued and available",
  issued_partially_sold: "Credits issued, partially sold",
  unsure: "Not sure",
};

export const COMPANY_SIZES = ["1-50", "51-250", "251-1000", "1001-5000", "5000+"] as const;

export const CORPORATE_REQUIREMENTS = [
  "emissions_assessment",
  "reduction_opportunities",
  "carbon_market_strategy",
  "reporting_support",
  "credit_procurement",
  "other",
] as const;
export const CORPORATE_REQUIREMENT_LABELS: Record<(typeof CORPORATE_REQUIREMENTS)[number], string> = {
  emissions_assessment: "Organisational emissions assessment",
  reduction_opportunities: "Carbon reduction opportunities",
  carbon_market_strategy: "Carbon market strategy",
  reporting_support: "Reporting and documentation support",
  credit_procurement: "Carbon credit procurement",
  other: "Something else",
};

export const BUYER_INTENDED_USES = [
  "voluntary_offsetting",
  "net_zero_commitment",
  "compliance",
  "resale",
  "exploring",
] as const;
export const BUYER_INTENDED_USE_LABELS: Record<(typeof BUYER_INTENDED_USES)[number], string> = {
  voluntary_offsetting: "Voluntary offsetting",
  net_zero_commitment: "Net-zero or climate commitment",
  compliance: "Compliance obligation",
  resale: "Resale / trading",
  exploring: "Still exploring",
};

export const LAND_OWNERSHIP_STATUSES = ["owned", "leased", "community", "government", "other"] as const;
export const LAND_OWNERSHIP_LABELS: Record<(typeof LAND_OWNERSHIP_STATUSES)[number], string> = {
  owned: "Owned",
  leased: "Leased",
  community: "Community / shared land",
  government: "Government land",
  other: "Other / not sure",
};

export const IMPLEMENTATION_STATUSES = ["idea", "planning", "implementing", "operational"] as const;
export const IMPLEMENTATION_STATUS_LABELS: Record<(typeof IMPLEMENTATION_STATUSES)[number], string> = {
  idea: "Idea stage",
  planning: "Planning / design",
  implementing: "Being implemented",
  operational: "Already operational",
};

export const USER_ROLES = ["admin", "staff"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const ARTICLE_STATUSES = ["draft", "published"] as const;
