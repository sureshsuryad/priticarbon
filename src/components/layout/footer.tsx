import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "./container";
import { Logo } from "./logo";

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
    <footer className="border-t border-line bg-white">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-6 text-muted">{site.tagline} Helping organisations explore carbon market opportunities, starting in India.</p>
          <address className="space-y-1 text-sm not-italic text-muted">
            <p>{site.address}</p>
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-primary">{site.email}</a>
            </p>
            {site.phone && <p><a href={`tel:${site.phone}`} className="hover:text-primary">{site.phone}</a></p>}
            {site.linkedin && (
              <p><a href={site.linkedin} className="hover:text-primary" rel="noopener noreferrer" target="_blank">LinkedIn</a></p>
            )}
          </address>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-ink">{col.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted hover:text-primary">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-xs leading-5 text-muted md:flex-row md:justify-between">
          <p>© {site.legalName}. All rights reserved.</p>
          <p className="max-w-2xl md:text-right">
            PritiCarbon is not a carbon-credit exchange or registry and does not issue, hold or trade credits. Information on this website is general and is not legal, financial or investment advice.
          </p>
        </Container>
      </div>
    </footer>
  );
}
