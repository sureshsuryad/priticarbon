import type { Metadata } from "next";
import { CorporateEnquiryForm } from "@/components/forms/corporate-form";
import { CheckList, RuledList } from "@/components/sections/cards";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { Section, SectionHeading } from "@/components/sections/section";
import { Accordion } from "@/components/ui/accordion";
import { JsonLd } from "@/components/ui/json-ld";
import { service } from "@/lib/structured-data";
import { ButtonLink } from "@/components/ui/button";

const description = "Organisational emissions assessment, Scope 1, 2 and 3, carbon reduction opportunities and carbon market strategy.";

export const metadata: Metadata = {
  title: "Corporate Carbon Consulting",
  description,
};

export default function CorporatePage() {
  return (
    <>
      <JsonLd data={service("Corporate carbon consulting", description, "/services/corporate-carbon-consulting")} />
      <PageHero
        image={photos.greenFactory}
        title="Know your emissions. Choose your next move."
        intro="Customers, investors and regulators increasingly ask about your emissions. We help you build a clear picture and decide what to do next."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Corporate services" }]}
      >
        <ButtonLink href="#enquiry-form" size="lg">Discuss your requirements</ButtonLink>
      </PageHero>

      <Section>
        <div className="split">
          <SectionHeading
            title="Measure first. Reduce next. Then decide on credits."
            intro="Carbon credits can play a role. They work best once you understand your own emissions and have a plan to reduce them."
          />
          <CheckList
            items={[
              "Set an emissions baseline for your organisation, using recognised accounting approaches.",
              "Find your largest sources and the most practical ways to reduce them.",
              "See which compliance or voluntary carbon markets may be relevant to you.",
              "Prepare documents that support your reporting and answer stakeholder questions.",
            ]}
          />
        </div>
      </Section>

      <Section tone="sage">
        <SectionHeading title="Where your emissions come from" />
        <RuledList className="mt-stack"
          items={[
            { title: "Scope 1: direct", text: "Emissions from sources you own or control, such as fuel burned on site, company vehicles and industrial processes." },
            { title: "Scope 2: purchased energy", text: "Indirect emissions from the electricity, steam, heating or cooling you buy." },
            { title: "Scope 3: value chain", text: "Other indirect emissions up and down your value chain, from purchased goods to the use of your products." },
          ]}
        />
      </Section>

      <Section>
        <SectionHeading title="What we can do for you" />
        <RuledList className="mt-stack"
          items={[
            { title: "Emissions assessment", text: "An inventory of your organisation's emissions, and a plan for collecting the data." },
            { title: "Reduction opportunities", text: "Options in priority order, based on cost, feasibility and impact." },
            { title: "Carbon market strategy", text: "A clear view of how compliance obligations or voluntary credits may fit your plans." },
            { title: "Reporting support", text: "Documents that support your disclosures and stakeholder requests." },
          ]}
        />
      </Section>

      <Section tone="sage">
        <div className="split">
          <div className="space-y-8">
            <SectionHeading title="Common questions" />
            <Accordion
              items={[
                { question: "Do we need to buy carbon credits?", answer: "Not necessarily. Many organisations start by measuring and reducing emissions. Credits may be relevant for residual emissions, specific commitments, or compliance obligations where applicable." },
                { question: "Is my company covered by India's compliance market?", answer: "Coverage depends on the sectors and entities notified under the Carbon Credit Trading Scheme. We can help you check the current official notifications for your sector." },
                { question: "What does an enquiry cost?", answer: "Nothing. We review your enquiry and, if there is a fit, propose next steps and any fees before work begins." },
              ]}
            />
          </div>
          <CorporateEnquiryForm />
        </div>
      </Section>
    </>
  );
}
