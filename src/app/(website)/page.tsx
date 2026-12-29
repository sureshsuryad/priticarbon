import { ArrowRight, ArrowUpRight, Leaf } from "lucide-react";
import { SplitWords } from "@/components/motion/split-words";
import Link from "next/link";
import { Suspense } from "react";
import { HeroField } from "@/components/hero/hero-field";
import { Container } from "@/components/layout/container";
import { CtaBand } from "@/components/sections/cta-band";
import { ArticlesSkeleton, LatestArticles } from "@/components/sections/latest-articles";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Eyebrow, Section, SectionHeading } from "@/components/sections/section";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Photos are free-licence images from Unsplash, used as illustration — not PritiCarbon projects. */
const heroPhoto = {
  src: "/images/hero/green-hills-1200.jpg",
  srcSet: "/images/hero/green-hills-1200.jpg 1200w, /images/hero/green-hills-2400.jpg 2400w",
  credit: "Illustrative photo · Unsplash",
};

const audiences = [
  {
    title: "Companies",
    text: "Understand your emissions, the carbon markets that may affect you and where support could help.",
    href: "/services/corporate-carbon-consulting",
    cta: "Corporate services",
  },
  {
    title: "Project developers",
    text: "Find out what it takes to turn a reduction or removal activity into a carbon project.",
    href: "/services/carbon-project-development",
    cta: "Submit a project enquiry",
  },
  {
    title: "Credit buyers",
    text: "Tell us the credits you need — standard, vintage, volume — and we will look for matching supply.",
    href: "/buyers",
    cta: "Share your requirements",
  },
  {
    title: "Credit suppliers",
    text: "Present projects or available credits for private review by our team.",
    href: "/suppliers",
    cta: "Submit supply details",
  },
];

const services = [
  {
    title: "Corporate carbon consulting",
    text: "Emissions assessment across Scope 1, 2 and 3, reduction opportunities, carbon market strategy and reporting support.",
    href: "/services/corporate-carbon-consulting",
  },
  {
    title: "Carbon project development",
    text: "Feasibility screening, documentation planning and guidance through validation, registration and verification with the relevant programme.",
    href: "/services/carbon-project-development",
  },
  {
    title: "Buyer and supplier connections",
    text: "Understanding real buyer requirements and reviewing potential supply, to identify where the two may fit.",
    href: "/buyers",
  },
];

const steps = [
  { title: "Tell us what you need", description: "Choose the enquiry that fits you and share the information you have. There is no cost to enquire." },
  { title: "Preliminary review", description: "Our team reviews your submission and may ask follow-up questions or for supporting documents." },
  { title: "Discussion", description: "We discuss what is realistic, which markets or programmes may apply, and the likely next steps." },
  { title: "Next steps, if relevant", description: "Where there is a fit, we propose how we can help. If there isn't, we tell you so." },
];

const marketFacts = [
  { title: "India — compliance", text: "Greenhouse-gas emission intensity targets for notified obligated entities." },
  { title: "India — offset mechanism", text: "Eligible non-obligated entities may register projects for potential issuance of Carbon Credit Certificates." },
  { title: "International voluntary", text: "Independent standards with third-party validation and verification." },
  { title: "Every stage is distinct", text: "Potential, validated, registered, verified, issued and retired mean different things." },
];

const categories = [
  "Agriculture",
  "Renewable energy",
  "Forestry & land use",
  "Waste management",
  "Industrial processes",
  "Energy efficiency",
  "Blue carbon",
  "Other activities",
];

export default function HomePage() {
  return (
    <>
      <HeroField photo={heroPhoto} />

      {/* Why we exist: the statement brightens word by word as it scrolls into view. */}
      <section className="py-24 sm:py-32 lg:py-40">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-y-12">
          <Eyebrow className="lg:col-span-12">Why we exist</Eyebrow>
          <p data-anim="words" data-reveal className="font-display text-[clamp(1.9rem,4.3vw,4rem)] font-bold leading-[1.06] tracking-[-0.01em] text-primary [font-stretch:80%] lg:col-span-11">
            <SplitWords mask={false} text="Carbon markets can direct finance to real emission reductions — but they are complex, fast-changing and easy to misunderstand." />
          </p>
          <div data-anim="rise" data-reveal className="space-y-4 text-lg leading-8 text-muted lg:col-span-5 lg:col-start-7">
            <p>Companies struggle to know what applies to them, project owners don&apos;t know whether their activity qualifies, and buyers find it hard to locate suitable supply.</p>
            <p className="text-primary">Our mission is to help each of these groups understand their options clearly and act on genuine opportunities.</p>
          </div>
        </Container>
      </section>

      {/* Who we help: one big row per journey. */}
      <section className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading eyebrow="Who we help" title="Four journeys, one clear starting point" intro="Each group has a different problem, so each has its own page and its own enquiry form." />
          <ol className="mt-14 border-t border-primary/20">
            {audiences.map((a, i) => (
              <li key={a.title}>
                <Link
                  href={a.href}
                  data-anim="batch"
                  data-reveal
                  className="group relative isolate grid gap-3 border-b border-primary/20 py-8 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  <span aria-hidden className="absolute -inset-x-3 inset-y-0 -z-10 origin-bottom scale-y-0 bg-accent-light transition-transform duration-500 ease-out-expo group-hover:scale-y-100 sm:-inset-x-5" />
                  <span className="tabular text-sm text-muted lg:col-span-1">0{i + 1}</span>
                  <span className="display text-[clamp(2.4rem,5.6vw,5.25rem)] text-primary transition-transform duration-500 ease-out-expo group-hover:translate-x-2 lg:col-span-5">{a.title}</span>
                  <span className="max-w-md leading-7 text-muted transition-colors group-hover:text-primary lg:col-span-4">{a.text}</span>
                  <span className="flex items-center gap-3 font-semibold text-primary lg:col-span-2 lg:justify-end">
                    <span className="lg:sr-only">{a.cta}</span>
                    <span className="flex size-12 items-center justify-center rounded-full border border-primary/25 transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                      <ArrowUpRight aria-hidden className="size-5" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* What we do: heading and photo stay put while the three services scroll past. */}
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow="What we do" title="Three areas of service" />
              <div data-anim="clip" data-reveal className="mt-10 aspect-[16/10] overflow-hidden lg:aspect-[4/5]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero/crop-rows-900.jpg"
                  srcSet="/images/hero/crop-rows-900.jpg 900w, /images/hero/crop-rows-1800.jpg 1800w"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  alt=""
                  loading="lazy"
                  className="h-full w-full scale-110 object-cover"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {services.map((s, i) => (
              <Link key={s.title} href={s.href} data-anim="batch" data-reveal className="group block border-t border-primary/20 py-12 first:border-t-0 first:pt-0 lg:py-16">
                <span className="display tabular block text-[5.5rem] leading-none text-primary/10 transition-colors duration-500 group-hover:text-secondary/40">0{i + 1}</span>
                <h3 className="mt-3 text-3xl leading-tight [font-stretch:82%] sm:text-4xl">{s.title}</h3>
                <p className="mt-4 max-w-lg text-lg leading-8 text-muted">{s.text}</p>
                <span className="mt-7 inline-flex items-center gap-2 font-semibold text-primary">
                  <span className="link-draw">Learn more</span>
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* How it works */}
      <Section>
        <SectionHeading eyebrow="How PritiCarbon works" title="A simple, honest process" />
        <ProcessTimeline steps={steps} className="mt-16" />
      </Section>

      {/* Market overview over a drifting forest photograph. */}
      <section className="on-dark grain relative isolate overflow-hidden bg-primary py-24 text-white sm:py-32 lg:py-40">
        <div data-anim="parallax" data-speed="12" data-reveal aria-hidden className="absolute inset-0 -z-10 overflow-hidden opacity-40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero/misty-forest-900.jpg"
            srcSet="/images/hero/misty-forest-900.jpg 900w, /images/hero/misty-forest-1800.jpg 1800w"
            sizes="100vw"
            alt=""
            loading="lazy"
            className="h-full w-full scale-125 object-cover"
          />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/50 via-primary/80 to-primary" />
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Carbon market overview</Eyebrow>
            <h2 data-anim="lines" data-reveal className="mt-5 text-[clamp(2.5rem,6vw,5.5rem)] text-white"><SplitWords text="India first, with a global view" /></h2>
            <p data-anim="rise" data-reveal className="mt-6 max-w-xl text-lg leading-8 text-white/80">
              India&apos;s Carbon Credit Trading Scheme is creating new compliance and offset opportunities. International voluntary markets add further options — each with its own rules, standards and eligibility requirements.
            </p>
            <div data-anim="rise" data-reveal className="mt-10">
              <ButtonLink href="/carbon-markets" variant="secondary" size="lg">Understand carbon markets</ButtonLink>
            </div>
          </div>
          <dl className="self-end border-t border-white/25 lg:col-span-5 lg:col-start-8">
            {marketFacts.map((f) => (
              <div key={f.title} data-anim="batch" data-reveal className="grid grid-cols-[auto_1fr] gap-x-5 border-b border-white/25 py-6">
                <span aria-hidden className="mt-2.5 size-2 bg-accent-light" />
                <div>
                  <dt className="font-display text-xl font-bold [font-stretch:86%]">{f.title}</dt>
                  <dd className="mt-1.5 leading-7 text-white/70">{f.text}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Project categories: an endless band of names (a wrapped list for reduced motion). */}
      <section className="overflow-hidden py-24 sm:py-32">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Project categories" title="Activities we are interested in evaluating" />
          </div>
          <p data-anim="rise" data-reveal className="text-lg leading-8 text-muted lg:col-span-4 lg:col-start-9">
            Subject to the applicable methodology, programme rules and eligibility requirements. Not every activity can generate credits in every market.
          </p>
        </Container>
        <ul className="sr-only">
          {categories.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <div aria-hidden className="mt-14 border-y border-primary/15 py-5 motion-reduce:hidden sm:py-7">
          <div className="marquee flex w-max hover:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {categories.map((c, i) => (
                  <span key={c} className="flex items-center">
                    <span className={cn("display whitespace-nowrap px-6 text-[clamp(3rem,8vw,7.5rem)] sm:px-10", i % 2 ? "text-transparent [-webkit-text-stroke:1.5px_var(--color-primary)]" : "text-primary")}>
                      {c}
                    </span>
                    <Leaf strokeWidth={1.5} className="size-8 shrink-0 text-secondary sm:size-10" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <Container aria-hidden className="mt-12 hidden flex-wrap gap-x-8 gap-y-3 motion-reduce:flex">
          {categories.map((c) => <span key={c} className="display text-4xl text-primary">{c}</span>)}
        </Container>
        <Container className="mt-10">
          <Link href="/services/carbon-project-development" className="group inline-flex min-h-11 items-center gap-2 font-semibold text-primary">
            <span className="link-draw">Submit a project enquiry</span>
            <ArrowRight aria-hidden className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
          </Link>
        </Container>
      </section>

      {/* Knowledge */}
      <Section tone="white">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Knowledge Centre" title="Learn how carbon markets work" />
          <ButtonLink href="/knowledge" variant="secondary">All articles</ButtonLink>
        </div>
        <div className="mt-14">
          <Suspense fallback={<ArticlesSkeleton />}>
            <LatestArticles />
          </Suspense>
        </div>
      </Section>

      <CtaBand
        title="Ready to explore a carbon market opportunity?"
        actions={
          <>
            <ButtonLink href="/services/carbon-project-development" size="lg">Submit a project enquiry</ButtonLink>
            <ButtonLink href="/buyers" variant="secondary" size="lg">Share your credit requirements</ButtonLink>
          </>
        }
      >
        Tell us where you are starting from. We will review your information and respond honestly about what may be possible.
      </CtaBand>
    </>
  );
}
