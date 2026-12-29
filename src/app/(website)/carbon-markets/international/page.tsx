import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { Section } from "@/components/sections/section";
import { SourceList } from "@/components/sections/sources";
import { ButtonLink } from "@/components/ui/button";
import { MARKET_CONTENT_REVIEWED, SOURCES } from "@/content/sources";

export const metadata: Metadata = {
  title: "International Carbon Markets",
  description: "International voluntary carbon markets, carbon credit standards and registries, and independent validation and verification.",
};

export default function InternationalPage() {
  return (
    <>
      <PageHero
        image={photos.windSunset}
        title="International voluntary carbon markets"
        intro="Outside compliance schemes, organisations around the world buy and retire carbon credits voluntarily. Independent standards define what a credible credit is."
        breadcrumbs={[{ label: "Carbon markets", href: "/carbon-markets" }, { label: "International" }]}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <article className="prose-pc max-w-none">
            <h2>Standards and registries</h2>
            <p>
              Voluntary carbon credits are issued under independent standards (sometimes called programmes or crediting programmes). Each standard publishes its own rules and approved methodologies, and operates — or uses — a registry that records every credit from issuance to retirement.
            </p>
            <p>
              Commonly referenced examples include the Verified Carbon Standard (Verra) and Gold Standard, among others. Requirements differ between standards, so a project registered with one is not automatically eligible with another.
            </p>
            <h2>Independent validation and verification</h2>
            <p>
              Third-party assurance is central to credibility. Verra, for example, describes independent validation/verification bodies (VVBs) and separates <strong>validation</strong> — assessing a project&apos;s design — from <strong>verification</strong> — assessing the reductions or removals the project actually achieved.
            </p>
            <h2>How buyers assess quality</h2>
            <ul>
              <li>Is the project registered, and can the credits be found in the public registry?</li>
              <li>Are the reductions additional, and is the baseline conservative?</li>
              <li>How is the risk of reversal (for example, for forestry) managed?</li>
              <li>Are there credible social and environmental safeguards?</li>
              <li>Will the credits be retired with a clear record of the beneficiary?</li>
            </ul>
            <h2>India and international markets</h2>
            <p>
              Projects in India have historically participated in international voluntary markets. With the development of India&apos;s domestic scheme, project owners should consider how domestic rules, international standards and any applicable government authorisations interact before committing to a pathway.
            </p>
          </article>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SourceList sources={[SOURCES.verraVv, SOURCES.beeIcm]} lastReviewed={MARKET_CONTENT_REVIEWED} />
          </div>
        </div>
      </Section>
      <CtaBand title="Looking for credits that meet a specific standard?" actions={<ButtonLink href="/buyers#enquiry-form" variant="accent">Share your credit requirements</ButtonLink>} />
    </>
  );
}
