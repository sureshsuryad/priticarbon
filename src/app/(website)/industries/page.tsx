import type { Metadata } from "next";
import { RuledList } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { Section } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Industries",
  description: "Carbon market support for industrial, energy, agricultural and commercial organisations.",
};

const industries = [
  { title: "Heavy industry", text: "Cement, steel, aluminium, chemicals and refining: emissions baselines, intensity targets and reduction pathways." },
  { title: "Energy & power", text: "Generation and energy services: understanding where carbon market mechanisms may apply." },
  { title: "Textiles & manufacturing", text: "Supply-chain emissions requests from customers and practical efficiency opportunities." },
  { title: "Agriculture & food", text: "Farm-level practices, agroforestry and processing — as emissions sources and as potential projects." },
  { title: "Waste & municipal services", text: "Methane capture, composting and resource recovery projects." },
  { title: "Transport & logistics", text: "Fleet emissions and Scope 3 data for customers." },
  { title: "Real estate & services", text: "Scope 2 electricity emissions, building efficiency and reporting support." },
  { title: "Project developers", text: "Organisations developing reduction or removal activities across sectors." },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        image={photos.pipes}
        title="Sectors we work with"
        intro="Carbon market questions look different in every sector. These are the areas where we expect to be most useful."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Industries" }]}
      />
      <Section>
        <RuledList heading="h2" items={industries} />
      </Section>
      <CtaBand title="Don't see your sector?" actions={<ButtonLink href="/contact">Contact Priti Carbon</ButtonLink>}>
        We are happy to talk about any activity with a meaningful emissions footprint or reduction potential.
      </CtaBand>
    </>
  );
}
