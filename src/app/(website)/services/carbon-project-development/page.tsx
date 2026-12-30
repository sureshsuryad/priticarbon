import type { Metadata } from "next";
import { ProjectEnquiryForm } from "@/components/forms/project-form";
import { CheckList, Notice } from "@/components/sections/cards";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Section, SectionHeading } from "@/components/sections/section";
import { StatusLadder } from "@/components/sections/status-ladder";
import { WorkedExample } from "@/components/sections/worked-example";
import { JsonLd } from "@/components/ui/json-ld";
import { service } from "@/lib/structured-data";
import { ButtonLink } from "@/components/ui/button";

const description = "Find out whether your activity could become a carbon project. Feasibility review, documentation requirements and development stages.";

export const metadata: Metadata = {
  title: "Carbon Project Development",
  description,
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
      <JsonLd data={service("Carbon project development", description, "/services/carbon-project-development")} />
      <PageHero
        image={photos.mangroveRiver}
        title="Could your activity become a carbon project?"
        intro="A carbon project turns a measurable reduction or removal of greenhouse gases into credits. First it must meet the rules of a specific programme and be independently checked."
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Project development" }]}
      >
        <ButtonLink href="#enquiry-form" size="lg">Submit your project</ButtonLink>
        <ButtonLink href="/project-check" variant="secondary" size="lg">Is my project suitable?</ButtonLink>
      </PageHero>

      <Section>
        <div className="split">
          <SectionHeading title="What is a carbon project?" />
          <div className="max-w-[40rem] space-y-6 text-lead text-ink/90">
            <p>
              A carbon project is an activity that reduces or removes greenhouse-gas emissions compared with what would otherwise have happened. To generate credits, it must follow an approved methodology, be registered with a carbon programme, and have its results independently verified.
            </p>
            <p className="font-medium text-primary">Not every project is eligible. It depends on the programme, methodology, location and timing.</p>
          </div>
        </div>
      </Section>

      <Section tone="sage">
        <SectionHeading title="Projects we want to hear about" intro="All are subject to the applicable methodology and eligibility requirements." />
        <ul className="mt-stack grid gap-x-8 border-t border-primary/20 sm:grid-cols-2 lg:grid-cols-4">
          {types.map((t) => (
            <li key={t.label} className="border-b border-primary/20 py-8">
              <p className="font-display text-item font-medium text-primary">{t.label}</p>
              <p className="mt-2 text-muted">{t.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="split">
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
        <div className="split mt-section border-t border-primary/15 pt-section">
          <div>
            <h3 className="text-row">An estimate is not a credit</h3>
            <p className="mt-4 max-w-lg leading-7 text-muted">
              We use these nine stages consistently, and we never present an estimated quantity as issued credits.
            </p>
          </div>
          <StatusLadder />
        </div>
      </Section>

      <Section id="example" tone="sage">
        <WorkedExample />
      </Section>

      <Section>
        <div className="split">
          <SectionHeading title="What to send us" intro="You don't need all of this to enquire. The more you share, the more useful our first assessment will be." />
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
        <div className="mx-auto max-w-3xl space-y-8">
          <Notice title="Important">
            An enquiry or preliminary screening is not a confirmation of eligibility, registration or future credit issuance.
          </Notice>
          <ProjectEnquiryForm />
        </div>
      </Section>
    </>
  );
}
