import { Suspense } from "react";
import {
  ArrowRight,
  Building2,
  Factory,
  Globe2,
  Leaf,
  LineChart,
  Recycle,
  ShoppingCart,
  Sprout,
  Sun,
  Trees,
  Waves,
  Zap,
  Handshake,
  ClipboardCheck,
  Compass,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ArticlesSkeleton, LatestArticles } from "@/components/sections/latest-articles";
import { IconCard } from "@/components/sections/cards";
import { CtaBand } from "@/components/sections/cta-band";
import { HomeHero } from "@/components/hero/home-hero";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Section, SectionHeading } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button";

const audiences = [
  {
    icon: Building2,
    title: "Companies",
    text: "Understand your emissions, the carbon markets that may affect you and where support could help.",
    href: "/services/corporate-carbon-consulting",
    cta: "Corporate services",
  },
  {
    icon: Sprout,
    title: "Project developers",
    text: "Find out what it takes to turn a reduction or removal activity into a carbon project.",
    href: "/services/carbon-project-development",
    cta: "Submit a project enquiry",
  },
  {
    icon: ShoppingCart,
    title: "Credit buyers",
    text: "Tell us the credits you need — standard, vintage, volume — and we will look for matching supply.",
    href: "/buyers",
    cta: "Share your requirements",
  },
  {
    icon: Handshake,
    title: "Credit suppliers",
    text: "Present projects or available credits for private review by our team.",
    href: "/suppliers",
    cta: "Submit supply details",
  },
];

const steps = [
  { title: "Tell us what you need", description: "Choose the enquiry that fits you and share the information you have. There is no cost to enquire." },
  { title: "Preliminary review", description: "Our team reviews your submission and may ask follow-up questions or for supporting documents." },
  { title: "Discussion", description: "We discuss what is realistic, which markets or programmes may apply, and the likely next steps." },
  { title: "Next steps, if relevant", description: "Where there is a fit, we propose how we can help. If there isn't, we tell you so." },
];

const categories = [
  { icon: Sprout, label: "Agriculture" },
  { icon: Sun, label: "Renewable energy" },
  { icon: Trees, label: "Forestry & land use" },
  { icon: Recycle, label: "Waste management" },
  { icon: Factory, label: "Industrial processes" },
  { icon: Zap, label: "Energy efficiency" },
  { icon: Waves, label: "Blue carbon" },
  { icon: Leaf, label: "Other activities" },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Audience selector */}
      <Section>
        <SectionHeading eyebrow="Who we help" title="Four journeys, one clear starting point" intro="Each group has a different problem, so each has its own page and its own enquiry form." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <IconCard key={a.title} icon={a.icon} title={a.title} href={a.href} cta={a.cta}>
              {a.text}
            </IconCard>
          ))}
        </div>
      </Section>

      {/* Services overview */}
      <Section tone="white">
        <SectionHeading eyebrow="What we do" title="Three areas of service" />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <IconCard icon={LineChart} title="Corporate carbon consulting" href="/services/corporate-carbon-consulting">
            Emissions assessment across Scope 1, 2 and 3, reduction opportunities, carbon market strategy and reporting support.
          </IconCard>
          <IconCard icon={ClipboardCheck} title="Carbon project development" href="/services/carbon-project-development">
            Feasibility screening, documentation planning and guidance through validation, registration and verification with the relevant programme.
          </IconCard>
          <IconCard icon={Handshake} title="Buyer and supplier connections" href="/buyers">
            Understanding real buyer requirements and reviewing potential supply, to identify where the two may fit.
          </IconCard>
        </div>
      </Section>

      {/* How it works */}
      <Section>
        <SectionHeading eyebrow="How PritiCarbon works" title="A simple, honest process" />
        <ProcessTimeline steps={steps} className="mt-12" />
      </Section>

      {/* Market overview */}
      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-sage">Carbon market overview</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">India first, with a global view</h2>
            <p className="mt-4 text-lg leading-8 text-white/75">
              India&apos;s Carbon Credit Trading Scheme is creating new compliance and offset opportunities. International voluntary markets add further options — each with its own rules, standards and eligibility requirements.
            </p>
            <ButtonLink href="/carbon-markets" variant="secondary" className="mt-8">Understand carbon markets</ButtonLink>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Building2, title: "India — compliance", text: "Greenhouse-gas emission intensity targets for notified obligated entities." },
              { icon: Sprout, title: "India — offset mechanism", text: "Eligible non-obligated entities may register projects for potential issuance of Carbon Credit Certificates." },
              { icon: Globe2, title: "International voluntary", text: "Independent standards with third-party validation and verification." },
              { icon: ClipboardCheck, title: "Every stage is distinct", text: "Potential, validated, registered, verified, issued and retired mean different things." },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <c.icon aria-hidden className="size-5 text-sage" />
                <h3 className="mt-3 font-bold">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-white/70">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Project categories */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Project categories"
          title="Activities we are interested in evaluating"
          intro="Subject to the applicable methodology, programme rules and eligibility requirements. Not every activity can generate credits in every market."
        />
        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((c) => (
            <li key={c.label} className="flex items-center gap-3 rounded-2xl border border-line bg-offwhite p-4">
              <c.icon aria-hidden className="size-5 shrink-0 text-secondary" />
              <span className="font-semibold text-primary">{c.label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ButtonLink href="/services/carbon-project-development" variant="text">Submit a project enquiry →</ButtonLink>
        </div>
      </Section>

      {/* Knowledge */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Knowledge Centre" title="Learn how carbon markets work" />
          <ButtonLink href="/knowledge" variant="secondary">All articles</ButtonLink>
        </div>
        <div className="mt-12">
          <Suspense fallback={<ArticlesSkeleton />}>
            <LatestArticles />
          </Suspense>
        </div>
      </Section>

      <CtaBand
        title="Ready to explore a carbon market opportunity?"
        actions={
          <>
            <ButtonLink href="/services/carbon-project-development" variant="accent">Submit a project enquiry</ButtonLink>
            <ButtonLink href="/buyers" variant="secondary">Share your credit requirements</ButtonLink>
          </>
        }
      >
        Tell us where you are starting from. We will review your information and respond honestly about what may be possible.
      </CtaBand>
    </>
  );
}
