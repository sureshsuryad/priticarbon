import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { ProjectCheck } from "@/components/sections/project-check";
import { Section } from "@/components/sections/section";

export const metadata: Metadata = {
  title: "Is My Project Suitable?",
  description: "Answer five short questions for a first indication of whether your idea could become a carbon project, and what to sort out before you go further.",
};

export default function ProjectCheckPage() {
  return (
    <>
      <PageHero
        title="Is my project suitable?"
        intro="Answer five questions and see what a carbon programme is likely to ask about. It takes about a minute. Your answers stay on this page: nothing is saved or sent."
        breadcrumbs={[{ label: "Project development", href: "/services/carbon-project-development" }, { label: "Project check" }]}
      />
      <Section>
        <div className="max-w-3xl">
          <ProjectCheck />
        </div>
      </Section>
    </>
  );
}
