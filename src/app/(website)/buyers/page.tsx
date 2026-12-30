import type { Metadata } from "next";
import { BuyerEnquiryForm } from "@/components/forms/buyer-form";
import { CheckList, Notice } from "@/components/sections/cards";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Section, SectionHeading } from "@/components/sections/section";
import { JsonLd } from "@/components/ui/json-ld";
import { service } from "@/lib/structured-data";
import { ButtonLink } from "@/components/ui/button";

const description = "Share the standard, project type, vintage and volume of carbon credits you need. We look for potential supply and tell you honestly if there is no good match.";

export const metadata: Metadata = {
  title: "For Carbon Credit Buyers",
  description,
};

export default function BuyersPage() {
  return (
    <>
      <JsonLd data={service("Carbon credit sourcing for buyers", description, "/buyers")} />
      <PageHero
        image={photos.windClouds}
        title="Tell us the credits you need. We'll look for a match."
        intro="We use your requirements to search for suitable projects and suppliers. If we can't find a good match, we tell you."
        breadcrumbs={[{ label: "For buyers" }]}
      >
        <ButtonLink href="#enquiry-form" size="lg">Share your requirements</ButtonLink>
      </PageHero>
      <Section>
        <div className="split">
          <SectionHeading title="What makes a credit right for you" />
          <CheckList
            items={[
              "Programme or standard: compliance, CCTS offset mechanism or an international voluntary standard",
              "Project type and location, and any co-benefits that matter to you",
              "Vintage: the year the reductions took place",
              "Intended use, including whether credits will be retired on your behalf",
              "Evidence: registry records showing issuance, ownership and, later, retirement",
            ]}
          />
        </div>
      </Section>
      <Section className="border-t border-primary/15">
        <div className="split">
          <SectionHeading title="From requirement to shortlist" />
          <ProcessTimeline
            steps={[
              { title: "Share requirements", description: "Use the form below. Approximate answers are fine." },
              { title: "Clarify", description: "We confirm details such as intended use, standards and timing." },
              { title: "Search", description: "We look for potential supply that fits your criteria." },
              { title: "Review options", description: "Where we find a fit, we share information for your own due diligence." },
            ]}
          />
        </div>
      </Section>
      <Section tone="sage">
        <div className="mx-auto max-w-3xl space-y-8">
          <Notice>
            Priti Carbon is not a carbon-credit exchange and does not hold credit inventory, process payments or offer escrow. Any transaction would follow the rules of the relevant programme and applicable regulation.
          </Notice>
          <BuyerEnquiryForm />
        </div>
      </Section>
    </>
  );
}
