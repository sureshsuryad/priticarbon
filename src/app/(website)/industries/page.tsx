import type { Metadata } from "next";
import { RuledList } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { Section } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Carbon Markets by Industry",
  description: "Carbon market questions by sector: heavy industry, energy, textiles, agriculture, waste, transport and real estate, and where Priti Carbon can help.",
};

const industries = [
  { title: "Heavy industry", text: "Cement, steel, aluminium, chemicals and refining. Emissions baselines, intensity targets and reduction pathways." },
  { title: "Energy & power", text: "Generation and energy services. Where carbon market mechanisms may apply to you." },
  { title: "Textiles & manufacturing", text: "Emissions requests from your customers, and practical ways to use less energy." },
  { title: "Agriculture & food", text: "Farm practices, agroforestry and processing, both as sources of emissions and as potential projects." },
  { title: "Waste & municipal services", text: "Methane capture, composting and resource recovery projects." },
  { title: "Transport & logistics", text: "Fleet emissions, and the Scope 3 data your customers ask for." },
  { title: "Real estate & services", text: "Scope 2 electricity emissions, building efficiency and reporting support." },
  { title: "Project developers", text: "Organisations developing reduction or removal activities across sectors." },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        image={photos.pipes}
        title="Every sector has its own carbon question"
        intro="The rules, the data and the opportunities change from one sector to the next. These are the areas where we expect to be most useful."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Industries" }]}
      />
      <Section>
        <RuledList heading="h2" items={industries} />
      </Section>
      <CtaBand title="Don't see your sector?" actions={<ButtonLink href="/contact" size="lg">Talk to our team</ButtonLink>}>
        If your activity has a meaningful emissions footprint or reduction potential, we are happy to talk.
      </CtaBand>
    </>
  );
}
