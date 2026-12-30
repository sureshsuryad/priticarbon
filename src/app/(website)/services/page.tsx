import type { Metadata } from "next";
import { RuledList } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { Section } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Carbon Market Services",
  description: "Corporate carbon consulting, help with carbon project development, and connections between credit buyers and suppliers, starting in India.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={photos.canopy}
        title="Know where you stand in the carbon market"
        intro="We help organisations see where real carbon market opportunities exist, and where they don't."
        breadcrumbs={[{ label: "Services" }]}
      />
      <Section>
        <RuledList
          heading="h2"
          items={[
            { title: "Corporate carbon consulting", text: "For companies that need to understand their emissions, find reductions and decide how carbon markets fit their strategy.", href: "/services/corporate-carbon-consulting", cta: "See corporate services" },
            { title: "Carbon project development", text: "For landowners, facility operators and developers who want to know whether an activity could become a carbon project, and what that would take.", href: "/services/carbon-project-development", cta: "See project development" },
            { title: "For credit buyers", text: "For organisations that need credits of a specific standard, project type, vintage and volume.", href: "/buyers", cta: "Share your requirements" },
            { title: "For credit suppliers", text: "For developers and credit holders who want their projects or issued credits reviewed in private.", href: "/suppliers", cta: "Submit your supply" },
          ]}
        />
      </Section>
      <CtaBand title="Not sure where you fit?" actions={<ButtonLink href="/contact" size="lg">Talk to our team</ButtonLink>}>
        Send us a short message and we will point you in the right direction.
      </CtaBand>
    </>
  );
}
