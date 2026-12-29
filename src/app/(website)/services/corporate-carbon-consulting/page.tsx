import type { Metadata } from "next";
import { BarChart3, FileText, Factory, Lightbulb, Target, Truck } from "lucide-react";
import { CorporateEnquiryForm } from "@/components/forms/corporate-form";
import { CheckList, IconCard } from "@/components/sections/cards";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Corporate Carbon Consulting",
  description: "Organisational emissions assessment, Scope 1, 2 and 3, carbon reduction opportunities and carbon market strategy.",
};

export default function CorporatePage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate services"
        title="Understand your emissions and your carbon market options"
        intro="Customers, investors and regulators increasingly ask about emissions. We help you build a clear picture and decide what to do next."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Corporate Services" }]}
      >
        <ButtonLink href="#enquiry-form" size="lg">Discuss your requirements</ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Carbon management"
            title="Measure first, then reduce, then decide on credits"
            intro="Carbon credits can play a role, but they work best alongside a credible understanding of your own emissions and a plan to reduce them."
          />
          <CheckList
            items={[
              "Establish an organisational emissions baseline using recognised accounting approaches.",
              "Identify the largest sources and the most practical reduction opportunities.",
              "Understand which compliance or voluntary carbon markets may be relevant to you.",
              "Prepare documentation that supports reporting and stakeholder questions.",
            ]}
          />
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Scope 1, 2 and 3" title="Where emissions come from" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <IconCard icon={Factory} title="Scope 1 — direct">
            Emissions from sources you own or control, such as fuel burned on site, company vehicles and industrial processes.
          </IconCard>
          <IconCard icon={Lightbulb} title="Scope 2 — purchased energy">
            Indirect emissions from the electricity, steam, heating or cooling you buy.
          </IconCard>
          <IconCard icon={Truck} title="Scope 3 — value chain">
            Other indirect emissions up and down your value chain, from purchased goods to the use of your products.
          </IconCard>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="How we can help" title="Areas of support" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <IconCard icon={BarChart3} title="Emissions assessment">Organisational inventory and data collection approach.</IconCard>
          <IconCard icon={Target} title="Reduction opportunities">Prioritised options based on cost, feasibility and impact.</IconCard>
          <IconCard icon={Lightbulb} title="Carbon market strategy">How compliance obligations or voluntary credits may fit your plans.</IconCard>
          <IconCard icon={FileText} title="Reporting support">Documentation to support disclosures and stakeholder requests.</IconCard>
        </div>
      </Section>

      <Section tone="sage">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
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
