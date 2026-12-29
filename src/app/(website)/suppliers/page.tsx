import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { SupplierEnquiryForm } from "@/components/forms/supplier-form";
import { CheckList, Notice } from "@/components/sections/cards";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "For Carbon Credit Suppliers",
  description: "Present carbon projects or issued credits to PritiCarbon for private review.",
};

export default function SuppliersPage() {
  return (
    <>
      <PageHero
        eyebrow="For suppliers"
        title="Present your project or credits for private review"
        intro="We are building relationships with project developers and credit holders so we can respond to genuine buyer requirements."
        breadcrumbs={[{ label: "For Suppliers" }]}
      >
        <ButtonLink href="#enquiry-form" size="lg">Submit supply details</ButtonLink>
      </PageHero>
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="What to share" title="Information that helps buyers assess supply" />
          <CheckList
            items={[
              "Project type, location and the registry or programme it is registered with",
              "Registry project ID, so details can be checked in the public registry",
              "Credit status — registered, verified, issued — and the vintage",
              "Quantity of issued credits available. Please do not include estimated future credits",
              "Supporting documents such as registry statements or verification reports",
            ]}
          />
        </div>
      </Section>
      <Section tone="white">
        <div data-anim="rise" data-reveal className="flex gap-5 border-l-2 border-secondary py-2 pl-6 sm:gap-8 sm:pl-10">
          <Lock aria-hidden strokeWidth={1.5} className="size-8 shrink-0 text-secondary" />
          <div>
            <h2 className="text-[clamp(1.9rem,3.6vw,3rem)]">Your information stays private</h2>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">
              Submissions and documents are stored securely and seen only by our team. We do not show supplier information publicly without review and your explicit permission.
            </p>
          </div>
        </div>
      </Section>
      <Section tone="sage">
        <div className="mx-auto max-w-3xl space-y-6">
          <Notice>Reviewing a submission does not mean PritiCarbon has verified the project or credits, or that a buyer has been found.</Notice>
          <SupplierEnquiryForm />
        </div>
      </Section>
    </>
  );
}
