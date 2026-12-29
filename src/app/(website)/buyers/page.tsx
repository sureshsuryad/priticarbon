import type { Metadata } from "next";
import { BuyerEnquiryForm } from "@/components/forms/buyer-form";
import { CheckList, Notice } from "@/components/sections/cards";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Section, SectionHeading } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "For Carbon Credit Buyers",
  description: "Share your carbon credit requirements — standard, project type, vintage and volume — and we will look for potential supply.",
};

export default function BuyersPage() {
  return (
    <>
      <PageHero
        image={photos.windClouds}
        title="Find credit supply that matches your requirements"
        intro="Tell us exactly what you need. We use your requirements to search for suitable projects and suppliers — and we will tell you if we can't find a good match."
        breadcrumbs={[{ label: "For buyers" }]}
      >
        <ButtonLink href="#enquiry-form" size="lg">Share your credit requirements</ButtonLink>
      </PageHero>
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading title="What makes a credit suitable for you" />
          <CheckList
            items={[
              "Programme or standard — compliance, CCTS offset mechanism or an international voluntary standard",
              "Project type and location, and any co-benefits that matter to you",
              "Vintage — the year the reductions took place",
              "Intended use, including whether credits will be retired on your behalf",
              "Evidence: registry records showing issuance, ownership and, later, retirement",
            ]}
          />
        </div>
      </Section>
      <Section className="border-t border-primary/15">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading title="From requirement to shortlist" />
          <ProcessTimeline
            steps={[
              { title: "Share requirements", description: "Use the form below. Approximate answers are fine." },
              { title: "Clarify", description: "We confirm details such as intended use, standards and timing." },
              { title: "Search", description: "We look for potential supply in our network that fits your criteria." },
              { title: "Review options", description: "Where we find a fit, we share information for your own due diligence." },
            ]}
          />
        </div>
      </Section>
      <Section tone="sage">
        <div className="mx-auto max-w-3xl space-y-6">
          <Notice>
            PritiCarbon is not a carbon-credit exchange and does not hold credit inventory, process payments or offer escrow. Any transaction would follow the rules of the relevant programme and applicable regulation.
          </Notice>
          <BuyerEnquiryForm />
        </div>
      </Section>
    </>
  );
}
