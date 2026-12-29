import type { Metadata } from "next";
import { Globe2, Landmark } from "lucide-react";
import { IconCard, Notice } from "@/components/sections/cards";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section";
import { SourceList } from "@/components/sections/sources";
import { StatusLadder } from "@/components/sections/status-ladder";
import { MARKET_CONTENT_REVIEWED, SOURCES } from "@/content/sources";

export const metadata: Metadata = {
  title: "Carbon Markets Explained",
  description: "Compliance and voluntary carbon markets, India's Carbon Credit Trading Scheme, standards and registries, and the carbon credit lifecycle.",
};

const lifecycle = [
  { term: "Validation", text: "An independent body checks the project design against the programme's rules and methodology before it starts generating credits." },
  { term: "Registration", text: "The programme accepts the project into its registry." },
  { term: "Verification", text: "After a monitoring period, an independent body checks the reported reductions or removals." },
  { term: "Issuance", text: "The programme issues credits for the verified quantity into a registry account. One credit usually represents one tonne of CO₂-equivalent." },
  { term: "Transfer", text: "Credits move between registry accounts when they are sold, following the programme's and regulator's rules." },
  { term: "Retirement", text: "Credits are permanently retired in the registry so the reduction can be claimed. A retired credit cannot be sold again." },
];

export default function CarbonMarketsPage() {
  return (
    <>
      <PageHero
        eyebrow="Carbon markets"
        title="How carbon markets work"
        intro="An educational overview. Rules differ between markets and change over time, so not every project or credit can enter every market."
        breadcrumbs={[{ label: "Carbon Markets" }]}
      />
      <Section>
        <SectionHeading title="Two kinds of market" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <IconCard icon={Landmark} title="Compliance markets" href="/carbon-markets/india" cta="India's Carbon Credit Trading Scheme">
            Created by regulation. Covered entities must meet emissions targets or obligations, and the rules for which credits count are set by the regulator.
          </IconCard>
          <IconCard icon={Globe2} title="Voluntary markets" href="/carbon-markets/international" cta="International voluntary markets">
            Organisations buy and retire credits by choice, for example towards climate commitments. Independent standards set the rules for projects and credits.
          </IconCard>
        </div>
      </Section>
      <Section tone="white">
        <SectionHeading eyebrow="Lifecycle" title="From project to retired credit" intro="These are distinct steps. A project at one stage should never be described as if it had reached a later one." />
        <dl className="mt-14 grid gap-x-10 border-t border-primary/20 md:grid-cols-2 lg:grid-cols-3">
          {lifecycle.map((s, i) => (
            <div key={s.term} data-anim="batch" data-reveal className="border-b border-primary/20 py-8">
              <dt className="flex items-baseline gap-4 font-display text-2xl font-bold text-primary [font-stretch:84%]">
                <span className="display tabular text-4xl text-secondary/40">{String(i + 1).padStart(2, "0")}</span>
                {s.term}
              </dt>
              <dd className="mt-3 text-[0.9375rem] leading-7 text-muted">{s.text}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <SectionHeading eyebrow="Status" title="How we describe project status" intro="We use these statuses everywhere on this website and in our own records." />
            <Notice tone="warning">An estimated reduction is never the same as an issued credit.</Notice>
          </div>
          <StatusLadder />
        </div>
      </Section>
      <Section tone="white">
        <div className="max-w-3xl">
          <SourceList sources={Object.values(SOURCES)} lastReviewed={MARKET_CONTENT_REVIEWED} />
        </div>
      </Section>
    </>
  );
}
