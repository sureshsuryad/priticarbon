import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/articles";
import { site } from "@/lib/site";

const staticPaths = [
  "",
  "/about",
  "/services",
  "/services/corporate-carbon-consulting",
  "/services/carbon-project-development",
  "/project-check",
  "/buyers",
  "/suppliers",
  "/carbon-markets",
  "/carbon-markets/india",
  "/carbon-markets/international",
  "/industries",
  "/knowledge",
  "/contact",
  "/privacy-policy",
  "/cookie-policy",
  "/terms",
  "/disclaimer",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getPublishedArticles().catch(() => []);
  return [
    ...staticPaths.map((p) => ({ url: `${site.url}${p}` })),
    ...articles.map((a) => ({ url: `${site.url}/knowledge/${a.slug}`, lastModified: a.publishedAt ?? undefined })),
  ];
}
