import type { Metadata } from "next";
import { Building, Factory, Flame, Hammer, Shirt, Sprout, Truck, Zap } from "lucide-react";
import { IconCard } from "@/components/sections/cards";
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
  { icon: Factory, title: "Heavy industry", text: "Cement, steel, aluminium, chemicals and refining: emissions baselines, intensity targets and reduction pathways." },
  { icon: Zap, title: "Energy & power", text: "Generation and energy services: understanding where carbon market mechanisms may apply." },
  { icon: Shirt, title: "Textiles & manufacturing", text: "Supply-chain emissions requests from customers and practical efficiency opportunities." },
  { icon: Sprout, title: "Agriculture & food", text: "Farm-level practices, agroforestry and processing — as emissions sources and as potential projects." },
  { icon: Flame, title: "Waste & municipal services", text: "Methane capture, composting and resource recovery projects." },
  { icon: Truck, title: "Transport & logistics", text: "Fleet emissions and Scope 3 data for customers." },
  { icon: Building, title: "Real estate & services", text: "Scope 2 electricity emissions, building efficiency and reporting support." },
  { icon: Hammer, title: "Project developers", text: "Organisations developing reduction or removal activities across sectors." },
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((i) => (
            <IconCard key={i.title} icon={i.icon} title={i.title}>{i.text}</IconCard>
          ))}
        </div>
      </Section>
      <CtaBand title="Don't see your sector?" actions={<ButtonLink href="/contact" variant="secondary">Contact PritiCarbon</ButtonLink>}>
        We are happy to talk about any activity with a meaningful emissions footprint or reduction potential.
      </CtaBand>
    </>
  );
}
