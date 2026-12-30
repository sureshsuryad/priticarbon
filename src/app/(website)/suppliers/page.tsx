import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { SupplierEnquiryForm } from "@/components/forms/supplier-form";
import { CheckList, Notice } from "@/components/sections/cards";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { Section, SectionHeading } from "@/components/sections/section";
import { JsonLd } from "@/components/ui/json-ld";
import { service } from "@/lib/structured-data";
import { ButtonLink } from "@/components/ui/button";

const description = "Submit your carbon project or issued credits to Priti Carbon for a private review. Nothing is shown publicly without your written permission.";

export const metadata: Metadata = {
  title: "For Carbon Credit Suppliers",
  description,
};

export default function SuppliersPage() {
  return (
    <>
      <JsonLd data={service("Carbon credit supply review", description, "/suppliers")} />
      <PageHero
        image={photos.solarFarm}
        title="Your project or credits, reviewed in private"
        intro="We are building relationships with project developers and credit holders, so we can respond when a genuine buyer requirement comes in."
        breadcrumbs={[{ label: "For suppliers" }]}
      >
        <ButtonLink href="#enquiry-form" size="lg">Submit your supply details</ButtonLink>
      </PageHero>
      <Section>
        <div className="split">
          <SectionHeading title="What helps a buyer say yes" />
          <CheckList
            items={[
              "Project type, location and the registry or programme it is registered with",
              "Registry project ID, so details can be checked in the public registry",
              "Credit status (registered, verified or issued) and the vintage",
              "Quantity of issued credits available. Please do not include estimated future credits",
              "Supporting documents such as registry statements or verification reports",
            ]}
          />
        </div>
      </Section>
      <Section tone="dark">
        <div className="flex gap-5 sm:gap-8">
          <Lock aria-hidden strokeWidth={1.5} className="mt-1 size-8 shrink-0 text-accent-light sm:mt-3" />
          <div>
            <h2 className="text-heading">Your information stays private</h2>
            <p className="mt-6 max-w-2xl text-lead text-white/85">
              Submissions and documents are stored securely and seen only by our team. We do not show supplier information publicly without review and your explicit permission.
            </p>
          </div>
        </div>
      </Section>
      <Section tone="sage">
        <div className="mx-auto max-w-3xl space-y-8">
          <Notice>Reviewing a submission does not mean Priti Carbon has verified the project or credits, or that a buyer has been found.</Notice>
          <SupplierEnquiryForm />
        </div>
      </Section>
    </>
  );
}
