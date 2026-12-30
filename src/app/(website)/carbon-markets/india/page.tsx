import type { Metadata } from "next";
import { Notice } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { Section } from "@/components/sections/section";
import { SourceList } from "@/components/sections/sources";
import { ButtonLink } from "@/components/ui/button";
import { MARKET_CONTENT_REVIEWED, SOURCES } from "@/content/sources";

export const metadata: Metadata = {
  title: "India's Carbon Market",
  description: "An overview of India's Carbon Credit Trading Scheme: the compliance mechanism, the offset mechanism, and trading of Carbon Credit Certificates.",
};

export default function IndiaPage() {
  return (
    <>
      <PageHero
        image={photos.teaLeaves}
        title="India's Carbon Credit Trading Scheme"
        intro="India is building a domestic carbon market with separate compliance and offset mechanisms. This page explains it in plain language and links to the official sources."
        breadcrumbs={[{ label: "Carbon markets", href: "/carbon-markets" }, { label: "India" }]}
      />
      <Section>
        <div className="split-aside">
          <article className="prose-pc">
            <h2>Overview</h2>
            <p>
              The Indian Carbon Market is being implemented through the Carbon Credit Trading Scheme (CCTS), with the Bureau of Energy Efficiency (BEE) playing a central administrative role. The scheme has two parts that work differently and serve different participants.
            </p>
            <h2>The compliance mechanism</h2>
            <p>
              Under the compliance mechanism, notified <strong>obligated entities</strong> in covered sectors are given greenhouse-gas emission intensity targets. Recent official information describes notified intensity targets across several industrial sectors. Entities that do better than their targets may receive Carbon Credit Certificates; entities that fall short may need to obtain certificates to meet their obligations.
            </p>
            <h2>The offset mechanism</h2>
            <p>
              BEE describes the offset mechanism as allowing eligible <strong>non-obligated entities</strong> to register projects for the potential issuance of Carbon Credit Certificates. Projects must use approved methodologies and follow the published procedure for registration, monitoring, verification and issuance.
            </p>
            <p>
              Registration under the offset mechanism is not automatic. Eligibility depends on the project type, the approved methodologies, and the procedural requirements in force at the time.
            </p>
            <h2>Trading Carbon Credit Certificates</h2>
            <p>
              The Central Electricity Regulatory Commission (CERC) has notified regulations for the purchase and sale of Carbon Credit Certificates. They set out a framework for transactions through power exchanges or another mode permitted by CERC, and identify Grid Controller of India as the registry for Carbon Credit Certificates.
            </p>
            <h2>What this means for you</h2>
            <ul>
              <li><strong>Companies</strong> in covered sectors should check whether they are, or may become, obligated entities.</li>
              <li><strong>Project developers</strong> should check whether their activity matches an approved offset methodology before investing in development.</li>
              <li><strong>Buyers</strong> should understand which certificates or credits are recognised for their intended use.</li>
            </ul>
          </article>
          <div className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <Notice tone="warning" title="Rules are evolving">
              Notifications, methodologies and procedures under CCTS are being issued and updated. Always confirm the current position with the official sources and, where needed, qualified legal advice.
            </Notice>
            <SourceList sources={[SOURCES.beeIcm, SOURCES.beeOffset, SOURCES.cerc, SOURCES.pib]} lastReviewed={MARKET_CONTENT_REVIEWED} />
          </div>
        </div>
      </Section>
      <CtaBand
        title="Exploring a project under the offset mechanism?"
        actions={
          <>
            <ButtonLink href="/contact" size="lg">Talk to our team</ButtonLink>
            <ButtonLink href="/services/carbon-project-development#enquiry-form" variant="secondary" size="lg">Submit your project</ButtonLink>
          </>
        }
      >
        Share what you know and we will give you an honest preliminary view.
      </CtaBand>
    </>
  );
}
