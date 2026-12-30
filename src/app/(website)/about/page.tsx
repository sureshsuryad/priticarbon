import type { Metadata } from "next";
import { RuledList } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Photo } from "@/components/ui/photo";
import { photos } from "@/content/photos";
import { Section, SectionHeading } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Priti Carbon is an early-stage carbon market services company, starting in India. Read why we exist, how we work and who is behind it.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={photos.hills}
        title="We make carbon markets clear enough to act on"
        intro="Priti Carbon is an early-stage carbon market services company. We are starting in India and plan to expand internationally."
        breadcrumbs={[{ label: "About" }]}
      />
      <Section>
        <div className="split">
          <SectionHeading title="Why we exist" />
          <div className="max-w-[40rem] space-y-6 text-lead text-ink/90">
            <p>
              Carbon markets can direct finance to real emission reductions. They are also complex, fast-changing and easy to misunderstand. Companies struggle to know what applies to them, project owners don&apos;t know whether their activity qualifies, and buyers find it hard to locate suitable supply.
            </p>
            <p className="font-medium text-primary">Our mission is to help each of them understand their options and act on genuine opportunities.</p>
          </div>
        </div>
      </Section>
      <Section tone="sage">
        <SectionHeading title="How we work" />
        <RuledList className="mt-stack"
          items={[
            { title: "Evidence first", text: "Our advice rests on official rules, approved methodologies and data that can be checked." },
            { title: "Honest answers", text: "If a project is unlikely to qualify, or no match exists, we say so early." },
            { title: "Exact status", text: "We never describe estimated reductions as verified or issued credits." },
            { title: "Confidentiality", text: "The information and documents you submit are kept private." },
          ]}
        />
      </Section>
      <Section>
        <div className="split">
          <div>
            <SectionHeading title="Who we are" />
            <p className="mt-6 max-w-[40rem] text-lead text-muted">
              We are a small founding team with backgrounds in sustainability and technology. We read every enquiry ourselves, ask for anything that is missing, and tell you what is realistic. If there is no fit, we say so.
            </p>
            <div className="relative mt-10 aspect-[3/2]">
              <Photo photo={photos.fieldWorkers} sizes="(min-width: 64rem) 40vw, 100vw" alt="People working in a rice field, with palm trees behind them" />
            </div>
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
              Priti Carbon is not a carbon-credit exchange, registry or validation/verification body, and does not issue, hold or trade carbon credits.
            </p>
          </div>
        </div>
        {site.team.length > 0 && (
          <ul className="mt-section grid gap-x-8 gap-y-10 border-t border-primary/20 pt-10 md:grid-cols-3">
            {site.team.map((person) => (
              <li key={person.name}>
                <h3 className="text-row">{person.name}</h3>
                <p className="mt-1 font-semibold text-secondary">{person.role}</p>
                <p className="mt-3 leading-7 text-muted">{person.bio}</p>
              </li>
            ))}
          </ul>
        )}
      </Section>
      <CtaBand title="Bring us your carbon question" actions={<ButtonLink href="/contact" size="lg">Talk to our team</ButtonLink>} />
    </>
  );
}
