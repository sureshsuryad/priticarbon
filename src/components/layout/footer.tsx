import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "./container";
import { ButtonLink } from "../ui/button";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Corporate services", href: "/services/corporate-carbon-consulting" },
      { label: "Project development", href: "/services/carbon-project-development" },
      { label: "Project check", href: "/project-check" },
      { label: "For buyers", href: "/buyers" },
      { label: "For suppliers", href: "/suppliers" },
      { label: "Industries", href: "/industries" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Carbon markets", href: "/carbon-markets" },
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
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Cookie policy", href: "/cookie-policy" },
      { label: "Terms and conditions", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="on-dark bg-primary text-white in-[.site:has([data-floating])]:pb-16">
      <Container className="grid gap-x-8 gap-y-16 py-20 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <p className="max-w-md font-display text-row font-medium text-white">Straight answers on carbon markets, starting in India.</p>
          <address className="mt-8 space-y-1.5 not-italic text-white/80">
            <p>{site.address}</p>
            <p>
              <a href={`mailto:${site.email}`} className="link-draw inline-flex min-h-11 items-center text-white">{site.email}</a>
            </p>
            {site.phone && <p><a href={`tel:${site.phone.replaceAll(" ", "")}`} className="link-draw inline-flex min-h-11 items-center text-white">{site.phone}</a></p>}
            {site.linkedin && (
              <p><a href={site.linkedin} className="link-draw inline-flex min-h-11 items-center text-white" rel="noopener noreferrer" target="_blank">LinkedIn</a></p>
            )}
          </address>
          <ButtonLink href="/contact" className="mt-8">Talk to our team</ButtonLink>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4 lg:col-span-7">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-item text-white">{col.title}</h2>
              <ul className="mt-4">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-11 lg:min-h-10 items-center text-white/85 hover:text-white">
                      <span className="link-draw">{l.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
      <div className="border-t border-white/20">
        <Container className="split !gap-y-4 py-8 text-sm leading-6 text-white/75">
          <p>© {site.copyrightYear} {site.name}. All rights reserved.{site.isSample && " Preview with sample company details."}</p>
          <p className="max-w-lg">
            Priti Carbon is not a carbon-credit exchange or registry and does not issue, hold or trade credits. Information on this website is general and is not legal, financial or investment advice. Photographs are illustrative (Unsplash and Flickr, <Link href="/disclaimer#photographs" className="underline underline-offset-2 hover:text-white">credits</Link>).
          </p>
        </Container>
      </div>
    </footer>
  );
}
