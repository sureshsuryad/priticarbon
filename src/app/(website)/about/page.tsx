import type { Metadata } from "next";
import { Eye, Scale, ShieldCheck, Users } from "lucide-react";
import { IconCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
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
        eyebrow="About us"
        title="Making carbon market opportunities clearer"
        intro="PritiCarbon is a startup-stage carbon market services company, starting in India with plans to expand internationally."
        breadcrumbs={[{ label: "About" }]}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="Mission" title="Why we exist" />
          <div className="space-y-4 text-lg leading-8 text-ink/90">
            <p>
              Carbon markets can direct finance to real emission reductions — but they are complex, fast-changing and easy to misunderstand. Companies struggle to know what applies to them, project owners don&apos;t know whether their activity qualifies, and buyers find it hard to locate suitable supply.
            </p>
            <p>Our mission is to help each of these groups understand their options clearly and act on genuine opportunities.</p>
          </div>
        </div>
      </Section>
      <Section tone="white">
        <SectionHeading eyebrow="Our approach" title="How we work" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <IconCard icon={Eye} title="Evidence first">We base advice on official rules, approved methodologies and verifiable data.</IconCard>
          <IconCard icon={Scale} title="Honest assessments">If a project is unlikely to qualify or a match doesn&apos;t exist, we say so early.</IconCard>
          <IconCard icon={ShieldCheck} title="Clear status">We never describe estimated reductions as verified or issued credits.</IconCard>
          <IconCard icon={Users} title="Confidentiality">Submitted information and documents are kept private.</IconCard>
        </div>
      </Section>
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Team" title="Who we are" />
            {/* TODO(founders): add team profiles (name, role, short bio, photo) once approved for publication. */}
            <p className="mt-4 text-lg leading-8 text-muted">
              We are a small founding team with backgrounds in sustainability and technology. Team profiles will be added here soon.
            </p>
          </div>
          <div className="border-t-2 border-primary pt-6">
            <h2 className="font-sans text-xs font-semibold normal-case tracking-[0.2em] text-muted [font-stretch:100%]">COMPANY INFORMATION</h2>
            <dl className="mt-5 space-y-4 text-[0.9375rem]">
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
                <dd><a href={`mailto:${site.email}`} className="font-semibold text-secondary hover:underline">{site.email}</a></dd>
              </div>
            </dl>
            <p className="mt-6 text-sm leading-6 text-muted">
              PritiCarbon is not a carbon-credit exchange, registry or validation/verification body, and does not issue, hold or trade carbon credits.
            </p>
          </div>
        </div>
      </Section>
      <CtaBand title="Let's talk" actions={<ButtonLink href="/contact" variant="secondary">Contact PritiCarbon</ButtonLink>} />
    </>
  );
}
