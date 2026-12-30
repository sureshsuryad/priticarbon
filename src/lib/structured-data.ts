import { site } from "./site";

/*
 * What search engines are told about the site. Only facts the pages also show: no ratings, clients or results.
 * Company details appear only once the owner has set real ones, never the samples or the blanks in site.ts.
 */

const id = (name: string) => `${site.url}/#${name}`;
const organisation = { "@id": id("organization") };

export function websiteGraph() {
  const real = site.isSample
    ? {}
    : {
        legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME || undefined,
        email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
        telephone: process.env.NEXT_PUBLIC_CONTACT_PHONE || undefined,
        address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS || undefined,
        sameAs: process.env.NEXT_PUBLIC_LINKEDIN_URL ? [process.env.NEXT_PUBLIC_LINKEDIN_URL] : undefined,
      };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", ...organisation, name: site.name, url: site.url, logo: `${site.url}/images/logo.svg`, description: site.description, ...real },
      { "@type": "WebSite", "@id": id("website"), name: site.name, url: site.url, description: site.description, inLanguage: "en", publisher: organisation },
    ],
  };
}

export function breadcrumbList(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      // The page itself comes last and needs no address.
      item: item.href && new URL(item.href, site.url).href,
    })),
  };
}

export function service(name: string, description: string, path: string) {
  return { "@context": "https://schema.org", "@type": "Service", name, description, url: site.url + path, provider: organisation, areaServed: "IN" };
}

type Published = { slug: string; title: string; summary: string; publishedAt: Date | null; lastReviewedAt: string | null };

/** Null for the sample articles: they are not real publications. */
export function article(a: Published) {
  if (site.isSample || !a.publishedAt) return null;
  const url = `${site.url}/knowledge/${a.slug}`;
  const reviewed = a.lastReviewedAt ? new Date(a.lastReviewedAt) : a.publishedAt;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.summary,
    url,
    mainEntityOfPage: url,
    datePublished: a.publishedAt.toISOString(),
    dateModified: (reviewed > a.publishedAt ? reviewed : a.publishedAt).toISOString(),
    author: organisation,
    publisher: organisation,
  };
}
