// Company details shown across the website. Replace the placeholders, or set
// the environment variables, before launch. Do not publish placeholder details.
export const site = {
  name: "Priti Carbon",
  tagline: "Carbon markets. Clearer opportunities.",
  description:
    "Priti Carbon helps businesses, project developers and carbon-credit buyers explore carbon market opportunities, starting in India.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME ?? "[Company legal name]",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@priticarbon.example",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS ?? "[Registered office address], India",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
} as const;
