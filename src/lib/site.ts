import { whatsappDigits } from "./phone";

// Company details shown across the website. Replace the placeholders, or set
// the environment variables, before launch. Do not publish placeholder details.

/**
 * Dummy details for looking at a finished page. next.config.ts turns them on for Vercel previews and for
 * SAMPLE_DETAILS=1 on this computer, never for the live site. A real environment variable always wins.
 */
const sample =
  process.env.SAMPLE_DETAILS === "1"
    ? {
        legalName: "Priti Carbon Sample Company Pvt. Ltd.",
        email: "hello@example.com",
        phone: "+91 00000 00000",
        address: "12 Sample Street, Example Nagar, Sample City 000000, India",
        linkedin: "https://example.com",
        updated: "1 January 2027 (sample date)",
        providers: "Our providers are Sample Hosting, Sample Database and Sample Email, all located in Sample Country.",
        retention: "24 months (sample period)",
        grievance: "Our Grievance Officer is Sample Name (grievance@example.com).",
        liability: "Sample clause: as far as the law allows, we are not liable for losses that come from relying on the general information on this website.",
        jurisdiction: "The courts of Sample City have jurisdiction.",
        team: [
          { name: "Sample Name One", role: "Founder", bio: "A short profile goes here: background, what they look after and why they joined." },
          { name: "Sample Name Two", role: "Projects", bio: "A short profile goes here, in the same two or three lines as everyone else." },
          { name: "Sample Name Three", role: "Technology", bio: "A short profile goes here. A photo can sit beside it once it is approved." },
        ],
      }
    : undefined;

export const site = {
  name: "Priti Carbon",
  copyrightYear: 2027,
  tagline: "Carbon projects and credits, explained clearly",
  description:
    "Priti Carbon helps companies, project developers and credit buyers find real carbon market opportunities, starting in India. Straight answers from the first enquiry.",
  // On Vercel the live address is known without any setup, so search engines and link previews never get "localhost".
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME ?? sample?.legalName ?? "[Company legal name]",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? sample?.email ?? "hello@priticarbon.example",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? sample?.phone ?? "",
  /** Digits for wa.me links. Empty, so every WhatsApp button hides, until a real number is set. */
  whatsapp: whatsappDigits(process.env.NEXT_PUBLIC_CONTACT_PHONE),
  address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS ?? sample?.address ?? "[Registered office address], India",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? sample?.linkedin ?? "",
  /** True while dummy details are showing. */
  isSample: Boolean(sample),
  /** Add approved profiles here (name, role, short bio). The section hides while it is empty. */
  team: sample?.team ?? [],
  /** Blanks in the privacy policy and terms, for the owner and their lawyer to fill in. */
  legal: {
    updated: sample?.updated ?? "[date]",
    providers: sample?.providers ?? "[List providers and their locations.]",
    retention: sample?.retention ?? "[retention period]",
    grievance: sample?.grievance ?? "[Add Grievance Officer details as required.]",
    liability: sample?.liability ?? "[Limitation of liability clause to be drafted by counsel.]",
    jurisdiction: sample?.jurisdiction ?? "[Specify jurisdiction.]",
  },
};
