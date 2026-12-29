import type { Metadata } from "next";
import { ProjectEnquiryForm } from "@/components/forms/project-form";
import { CheckList, Notice } from "@/components/sections/cards";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Section, SectionHeading } from "@/components/sections/section";
import { StatusLadder } from "@/components/sections/status-ladder";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Carbon Project Development",
  description: "Find out whether your activity could become a carbon project. Feasibility review, documentation requirements and development stages.",
};

const types = [
  { label: "Agriculture", text: "Soil carbon, improved practices, agroforestry" },
  { label: "Renewable energy", text: "Where additionality and programme rules allow" },
  { label: "Forestry & land use", text: "Afforestation, reforestation, restoration" },
  { label: "Waste", text: "Methane capture, composting, recycling" },
  { label: "Industry", text: "Process and fuel-switch improvements" },
  { label: "Energy efficiency", text: "Equipment and building efficiency" },
  { label: "Blue carbon", text: "Mangroves and coastal ecosystems" },
  { label: "Other", text: "Tell us about your activity" },
];

export default function ProjectDevelopmentPage() {
  return (
    <>
      <PageHero
        image={photos.mangroveRiver}
        title="Could your activity become a carbon project?"
        intro="A carbon project turns a measurable reduction or removal of greenhouse gases into credits — but only after it meets the rules of a specific programme and is independently checked."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Project development" }]}
      >
        <ButtonLink href="#enquiry-form" size="lg">Submit a project enquiry</ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading title="What is a carbon project?" />
          <div className="space-y-4 text-lg leading-8 text-ink/90">
            <p>
              A carbon project is an activity that reduces or removes greenhouse-gas emissions compared with what would otherwise have happened. To generate credits, it must follow an approved methodology, be registered with a carbon programme, and have its results independently verified.
            </p>
            <p>Not every project is eligible, and eligibility depends on the programme, methodology, location and timing.</p>
          </div>
        </div>
      </Section>

      <Section tone="sage">
        <SectionHeading title="Projects we are interested in evaluating" intro="Subject to the applicable methodology and eligibility requirements." />
        <ul className="mt-14 grid gap-x-10 border-t border-primary/20 sm:grid-cols-2 lg:grid-cols-4">
          {types.map((t) => (
            <li key={t.label} className="border-b border-primary/20 py-6">
              <p className="font-display text-2xl font-bold text-primary [font-stretch:86%]">{t.label}</p>
              <p className="mt-2 text-muted">{t.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading title="From idea to issued credits" />
          <ProcessTimeline
            steps={[
              { title: "Feasibility", description: "Screen the activity against programmes and methodologies, and estimate potential reductions." },
              { title: "Design & documentation", description: "Prepare the project design document, monitoring plan and supporting evidence." },
              { title: "Validation & registration", description: "An independent body validates the design; the programme decides on registration." },
              { title: "Monitoring & verification", description: "Results are monitored and independently verified before any credits are issued." },
            ]}
          />
        </div>
        <div className="mt-20 grid gap-10 border-t border-primary/15 pt-16 lg:mt-28 lg:grid-cols-[1fr_1.2fr] lg:pt-24">
          <div>
            <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">Status means something specific</h3>
            <p className="mt-3 leading-7 text-muted">
              We use these stages consistently. An estimated quantity is never presented as issued credits.
            </p>
          </div>
          <StatusLadder />
        </div>
      </Section>

      <Section className="border-t border-primary/15">
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading title="What information helps" intro="You don't need all of this to enquire. It helps us give you a more useful first assessment." />
          <CheckList
            items={[
              "Location, boundaries and maps of the project area or facility",
              "Evidence of land or facility ownership, or rights to the activity",
              "Start date and implementation status",
              "Existing monitoring data: meter readings, fuel records, surveys, imagery",
              "Any previous registration with a carbon programme or other incentive scheme",
              "Contact details for the project owner and key partners",
            ]}
          />
        </div>
      </Section>

      <Section tone="sage">
        <div className="mx-auto max-w-3xl space-y-6">
          <Notice title="Important">
            An enquiry or preliminary screening is not a confirmation of eligibility, registration or future credit issuance.
          </Notice>
          <ProjectEnquiryForm />
        </div>
      </Section>
    </>
  );
}
