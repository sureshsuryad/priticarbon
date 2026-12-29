import type { Metadata } from "next";
import { ClipboardCheck, Handshake, LineChart, ShoppingCart } from "lucide-react";
import { IconCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { Section } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services",
  description: "Corporate carbon consulting, carbon project development support, and buyer and supplier connections.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={photos.canopy}
        title="Practical support across the carbon market"
        intro="We are a startup-stage team focused on helping organisations understand where real carbon market opportunities exist — and where they don't."
        breadcrumbs={[{ label: "Services" }]}
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <IconCard icon={LineChart} title="Corporate carbon consulting" href="/services/corporate-carbon-consulting" cta="Corporate services">
            For companies that want to understand their emissions, explore reduction opportunities, and decide how carbon markets fit their strategy.
          </IconCard>
          <IconCard icon={ClipboardCheck} title="Carbon project development" href="/services/carbon-project-development" cta="Project development">
            For landowners, facility operators and developers who want to know whether an activity could become a carbon project, and what that would take.
          </IconCard>
          <IconCard icon={ShoppingCart} title="For credit buyers" href="/buyers" cta="Share requirements">
            For organisations seeking carbon credits that meet specific requirements for standard, project type, vintage and volume.
          </IconCard>
          <IconCard icon={Handshake} title="For credit suppliers" href="/suppliers" cta="Submit supply">
            For developers and holders who want to present projects or issued credits for private review.
          </IconCard>
        </div>
      </Section>
      <CtaBand title="Not sure where you fit?" actions={<ButtonLink href="/contact" variant="secondary">Contact PritiCarbon</ButtonLink>}>
        Send us a short message and we will point you in the right direction.
      </CtaBand>
    </>
  );
}
