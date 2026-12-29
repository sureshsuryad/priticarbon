import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "./container";
import { ButtonLink } from "../ui/button";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Corporate Services", href: "/services/corporate-carbon-consulting" },
      { label: "Project Development", href: "/services/carbon-project-development" },
      { label: "For Buyers", href: "/buyers" },
      { label: "For Suppliers", href: "/suppliers" },
      { label: "Industries", href: "/industries" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Carbon Markets", href: "/carbon-markets" },
      { label: "India", href: "/carbon-markets/india" },
      { label: "International", href: "/carbon-markets/international" },
      { label: "Knowledge Centre", href: "/knowledge" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="on-dark grain relative isolate overflow-hidden bg-primary text-white">
      <Container className="grid gap-14 pb-12 pt-20 sm:pt-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="display text-[clamp(2.4rem,5vw,4rem)] text-white">
            Carbon markets.
            <br />
            <span className="text-accent-light">Clearer opportunities.</span>
          </p>
          <p className="mt-6 max-w-sm leading-7 text-white/70">Helping organisations explore carbon market opportunities, starting in India.</p>
          <address className="mt-6 space-y-1.5 text-sm not-italic text-white/70">
            <p>{site.address}</p>
            <p>
              <a href={`mailto:${site.email}`} className="link-draw text-white">{site.email}</a>
            </p>
            {site.phone && <p><a href={`tel:${site.phone}`} className="link-draw">{site.phone}</a></p>}
            {site.linkedin && (
              <p><a href={site.linkedin} className="link-draw" rel="noopener noreferrer" target="_blank">LinkedIn</a></p>
            )}
          </address>
          <ButtonLink href="/contact" className="mt-8">Contact us</ButtonLink>
        </div>
        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-sans text-xs font-semibold normal-case tracking-[0.2em] text-white/50 [font-stretch:100%]">{col.title.toUpperCase()}</h2>
              <ul className="mt-5 space-y-1">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-9 items-center text-white/85 hover:text-white">
                      <span className="link-draw">{l.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
      <p aria-hidden className="display pointer-events-none -mb-[2.5vw] select-none whitespace-nowrap text-center text-[16.5vw] leading-[0.8] text-white/[0.05]">
        PritiCarbon
      </p>
      <div className="relative border-t border-white/15">
        <Container className="flex flex-col gap-3 py-6 text-xs leading-5 text-white/55 md:flex-row md:justify-between md:gap-10">
          <p className="shrink-0">© {site.legalName}. All rights reserved.</p>
          <p className="max-w-2xl md:text-right">
            PritiCarbon is not a carbon-credit exchange or registry and does not issue, hold or trade credits. Information on this website is general and is not legal, financial or investment advice. Photographs are illustrative (Unsplash).
          </p>
        </Container>
      </div>
    </footer>
  );
}
