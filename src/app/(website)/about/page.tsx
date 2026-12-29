import type { Metadata } from "next";
import { RuledList } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { photos } from "@/content/photos";
import { Section, SectionHeading } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About PritiCarbon",
  description: "Our mission, our approach and company information.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={photos.hills}
        title="Making carbon market opportunities clearer"
        intro="PritiCarbon is a startup-stage carbon market services company, starting in India with plans to expand internationally."
        breadcrumbs={[{ label: "About" }]}
      />
      <Section>
        <div className="split">
          <SectionHeading title="Why we exist" />
          <div className="max-w-[40rem] space-y-6 text-lead text-ink/90">
            <p>
              Carbon markets can direct finance to real emission reductions — but they are complex, fast-changing and easy to misunderstand. Companies struggle to know what applies to them, project owners don&apos;t know whether their activity qualifies, and buyers find it hard to locate suitable supply.
            </p>
            <p>Our mission is to help each of these groups understand their options clearly and act on genuine opportunities.</p>
          </div>
        </div>
      </Section>
      <Section tone="sage">
        <SectionHeading title="How we work" />
        <RuledList className="mt-stack"
          items={[
            { title: "Evidence first", text: "We base advice on official rules, approved methodologies and verifiable data." },
            { title: "Honest assessments", text: "If a project is unlikely to qualify or a match doesn't exist, we say so early." },
            { title: "Clear status", text: "We never describe estimated reductions as verified or issued credits." },
            { title: "Confidentiality", text: "Submitted information and documents are kept private." },
          ]}
        />
      </Section>
      <Section>
        <div className="split">
          <div>
            <SectionHeading title="Who we are" />
            {/* TODO(founders): add team profiles (name, role, short bio, photo) once approved for publication. */}
            <p className="mt-6 max-w-[40rem] text-lead text-muted">
              We are a small founding team with backgrounds in sustainability and technology. Team profiles will be added here soon.
            </p>
          </div>
          <div className="border-t-2 border-primary pt-6">
            <h2 className="text-row">Company information</h2>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-muted">Legal name</dt>
                <dd className="font-semibold">{site.legalName}</dd>
              </div>
              <div>
                <dt className="text-muted">Registered office</dt>
                <dd className="font-semibold">{site.address}</dd>
              </div>
              <div>
                <dt className="text-muted">Email</dt>
                <dd><a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center font-semibold text-secondary hover:underline">{site.email}</a></dd>
              </div>
            </dl>
            <p className="mt-8 max-w-lg text-sm leading-6 text-muted">
              PritiCarbon is not a carbon-credit exchange, registry or validation/verification body, and does not issue, hold or trade carbon credits.
            </p>
          </div>
        </div>
      </Section>
      <CtaBand title="Let's talk" actions={<ButtonLink href="/contact">Contact PritiCarbon</ButtonLink>} />
    </>
  );
}
