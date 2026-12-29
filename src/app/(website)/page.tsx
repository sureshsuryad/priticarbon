import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { HeroField } from "@/components/hero/hero-field";
import { Container } from "@/components/layout/container";
import { PhotoSwap } from "@/components/motion/scrub";
import { CtaBand } from "@/components/sections/cta-band";
import { HomeArticles } from "@/components/sections/latest-articles";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { photos } from "@/content/photos";
import { PROJECT_STATUS_MEANINGS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const audiences = [
  {
    title: "Companies",
    text: "Understand your emissions, the carbon markets that may affect you and where support could help.",
    href: "/services/corporate-carbon-consulting",
    photo: photos.powerPlant,
  },
  {
    title: "Project developers",
    text: "Find out what it takes to turn a reduction or removal activity into a carbon project.",
    href: "/services/carbon-project-development",
    photo: photos.terraces,
  },
  {
    title: "Credit buyers",
    text: "Tell us the credits you need — standard, vintage, volume — and we will look for matching supply.",
    href: "/buyers",
    photo: photos.windField,
  },
  {
    title: "Credit suppliers",
    text: "Present projects or available credits for private review by our team.",
    href: "/suppliers",
    photo: photos.solarRows,
  },
];

const services = [
  {
    title: "Corporate carbon consulting",
    text: "Emissions assessment across Scope 1, 2 and 3, reduction opportunities, carbon market strategy and reporting support.",
    href: "/services/corporate-carbon-consulting",
    photo: photos.offices,
  },
  {
    title: "Carbon project development",
    text: "Feasibility screening, documentation planning and guidance through validation, registration and verification with the relevant programme.",
    href: "/services/carbon-project-development",
    photo: photos.mangroveRoots,
  },
  {
    title: "Buyer and supplier connections",
    text: "Understanding real buyer requirements and reviewing potential supply, to identify where the two may fit.",
    href: "/buyers",
    photo: photos.riverBend,
  },
];

const steps = [
  { title: "Tell us what you need", description: "Choose the enquiry that fits you and share the information you have. There is no cost to enquire." },
  { title: "Preliminary review", description: "Our team reviews your submission and may ask follow-up questions or for supporting documents." },
  { title: "Discussion", description: "We discuss what is realistic, which markets or programmes may apply, and the likely next steps." },
  { title: "Next steps, if relevant", description: "Where there is a fit, we propose how we can help. If there isn't, we tell you so." },
];

/** The weight of each word grows as a credit becomes real. Meanings come from the project status list. */
const stages = [
  { name: "Potential", meaning: PROJECT_STATUS_MEANINGS.potential, look: "font-[200]" },
  { name: "Validated", meaning: PROJECT_STATUS_MEANINGS.validated, look: "font-[320]" },
  { name: "Registered", meaning: PROJECT_STATUS_MEANINGS.registered, look: "font-[440]" },
  { name: "Verified", meaning: PROJECT_STATUS_MEANINGS.verified, look: "font-[580]" },
  { name: "Issued", meaning: PROJECT_STATUS_MEANINGS.credits_issued, look: "font-[850]" },
  { name: "Retired", meaning: PROJECT_STATUS_MEANINGS.retired, look: "font-[850] text-accent-light" },
];

const marketFacts = [
  { title: "India — compliance", text: "Greenhouse-gas emission intensity targets for notified obligated entities." },
  { title: "India — offset mechanism", text: "Eligible non-obligated entities may register projects for potential issuance of Carbon Credit Certificates." },
  { title: "International voluntary", text: "Independent standards with third-party validation and verification." },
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

const h2 = "text-[clamp(2.1rem,4.4vw,3.75rem)]";

export default function HomePage() {
  return (
    <>
      <HeroField />

      {/* Why we exist: the statement on white, with a tall photo on the right. */}
      <section className="py-20 sm:py-28 lg:py-36">
        <Container className="grid gap-12 lg:grid-cols-[8fr_3fr] lg:items-end lg:gap-20">
          <div>
            <h2 className="text-[clamp(1.95rem,4.3vw,3.75rem)] !leading-[1.08]">
              Carbon markets can direct finance to real emission reductions — but they are complex, fast-changing and easy to misunderstand.
            </h2>
            <div className="mt-10 grid gap-6 text-lg leading-8 text-muted sm:grid-cols-2 sm:gap-12">
              <p>Companies struggle to know what applies to them, project owners don&apos;t know whether their activity qualifies, and buyers find it hard to locate suitable supply.</p>
              <p className="text-primary">Our mission is to help each of these groups understand their options clearly and act on genuine opportunities.</p>
            </div>
          </div>
          <div className="relative aspect-[3/2] lg:aspect-[3/5]">
            <Photo photo={photos.paddy} sizes="(min-width: 64rem) 25vw, 100vw" />
          </div>
        </Container>
      </section>

      {/* Who we help: full-width rows. The photo shows on hover or keyboard focus, and is always there on touch screens. */}
      <section className="bg-sage-soft py-20 sm:py-28">
        <Container>
          <div className="grid gap-5 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
            <h2 className={cn(h2, "max-w-2xl")}>Four journeys, one clear starting point</h2>
            <p className="max-w-lg text-lg leading-8 text-muted">Each group has a different problem, so each has its own page and its own enquiry form.</p>
          </div>
          <ul data-who className="mt-12 border-t border-primary/25">
            {audiences.map((a) => (
              <li key={a.title}>
                <Link
                  href={a.href}
                  className="group relative grid grid-cols-[6.5rem_1fr] gap-x-5 border-b border-primary/25 py-7 hover:z-10 focus-visible:z-10 sm:grid-cols-[12rem_1fr] sm:gap-x-8 lg:min-h-40 lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  <span
                    aria-hidden
                    className="relative row-span-2 block aspect-square overflow-hidden sm:aspect-[4/3] lg:order-last lg:col-span-3 lg:row-span-1 reveal:pointer-events-none reveal:absolute reveal:right-0 reveal:top-1/2 reveal:h-56 reveal:w-72 reveal:-translate-y-1/2 reveal:scale-95 reveal:opacity-0 reveal:transition-[opacity,scale] reveal:duration-500 reveal:ease-out-expo reveal:group-hover:scale-100 reveal:group-hover:opacity-100 reveal:group-focus-visible:scale-100 reveal:group-focus-visible:opacity-100"
                  >
                    <Photo photo={a.photo} sizes="(min-width: 64rem) 20rem, (min-width: 40rem) 12rem, 6.5rem" />
                  </span>
                  <span className="flex items-center justify-between gap-3 font-display text-[clamp(1.5rem,4vw,3.25rem)] font-bold leading-tight tracking-[-0.015em] text-primary transition-colors [font-stretch:84%] group-hover:text-secondary lg:col-span-5">
                    {a.title}
                    <ArrowUpRight aria-hidden className="size-5 shrink-0 text-secondary lg:hidden" />
                  </span>
                  <span className="mt-2 max-w-md leading-7 text-muted lg:col-span-4 lg:mt-0">{a.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services: one full-width photo stays in place and changes while white panels scroll over it. */}
      <PhotoSwap className="swap:grid">
        <div aria-hidden className="hidden swap:col-start-1 swap:row-start-1 swap:block">
          <div className="sticky top-[4.5rem] h-[calc(100svh-4.5rem)] overflow-hidden bg-primary">
            {services.map((s, i) => (
              <div key={s.title} data-photo className={cn("absolute inset-0", i > 0 && "opacity-0")}>
                <Photo photo={s.photo} sizes="100vw" />
              </div>
            ))}
          </div>
        </div>
        <div className="swap:relative swap:col-start-1 swap:row-start-1 swap:mx-auto swap:w-full swap:max-w-7xl swap:px-8">
          {services.map((s, i) => (
            <article key={s.title} data-panel className="swap:flex swap:min-h-[calc(100svh-4.5rem)] swap:items-end swap:py-16">
              <div className="relative h-72 sm:h-96 swap:hidden">
                <Photo photo={s.photo} sizes="100vw" />
              </div>
              <div className="relative mr-5 -mt-14 bg-white sm:mr-16 swap:mr-0 swap:mt-0 swap:w-[38rem]">
                {i === 0 && <h2 className="border-b border-primary/20 px-5 py-5 text-2xl sm:px-9">Three areas of service</h2>}
                <div className="px-5 pb-14 pt-8 sm:px-9 swap:pb-10">
                  <h3 className="text-[clamp(2rem,3.6vw,3.25rem)] !leading-[1.05] [font-stretch:82%]">
                    <Link href={s.href} className="group transition-colors hover:text-secondary">
                      {s.title} <ArrowRight aria-hidden className="inline size-[0.7em] text-secondary transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </h3>
                  <p className="mt-5 text-lg leading-8 text-muted">{s.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </PhotoSwap>

      {/* The six stages of a credit: big words that grow heavier as the credit becomes real. */}
      <section className="on-dark bg-primary text-white">
        <div className="grid lg:grid-cols-[5fr_7fr]">
          <div className="relative isolate flex min-h-[30rem] flex-col justify-end px-5 pb-12 pt-32 sm:px-8 lg:pb-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
            <div aria-hidden className="absolute inset-0 -z-10">
              <Photo photo={photos.mistyForest} sizes="(min-width: 64rem) 42vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/60 to-primary" />
            </div>
            <h2 className="text-[clamp(2.4rem,5.2vw,4.75rem)] text-white">India first, with a global view</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/90">
              India&apos;s Carbon Credit Trading Scheme is creating new compliance and offset opportunities. International voluntary markets add further options — each with its own rules, standards and eligibility requirements.
            </p>
            <ButtonLink href="/carbon-markets" variant="secondary" size="lg" className="mt-8 self-start">Understand carbon markets</ButtonLink>
          </div>
          <div className="px-5 py-14 sm:px-8 lg:py-20 lg:pl-16 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            <h3 className="font-sans text-xl !font-normal leading-8 !tracking-normal text-white [font-stretch:100%] sm:text-2xl sm:leading-9">
              Every stage is distinct. Potential, validated, registered, verified, issued and retired mean different things.
            </h3>
            <ol className="mt-9">
              {stages.map((s) => (
                <li key={s.name} className="grid gap-x-8 gap-y-1 border-t border-white/25 py-4 sm:grid-cols-[1.2fr_1fr] sm:items-center">
                  <span className={cn("font-display text-[clamp(3rem,5.4vw,4.75rem)] leading-none tracking-[-0.015em] [font-stretch:82%]", s.look)}>{s.name}</span>
                  <span className="leading-6 text-white/80">{s.meaning}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <Container>
          <dl className="grid gap-x-12 gap-y-8 border-t border-white/25 py-12 sm:grid-cols-3 sm:py-16">
            {marketFacts.map((f) => (
              <div key={f.title}>
                <dt className="font-display text-xl font-bold [font-stretch:86%]">{f.title}</dt>
                <dd className="mt-2 leading-7 text-white/80">{f.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* How it works: the line draws down the left, a tall photo fills the right edge. */}
      <section className="grid lg:grid-cols-[7fr_5fr]">
        <div className="px-5 py-20 sm:px-8 sm:py-28 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16">
          <h2 className={h2}>A simple, honest process</h2>
          <ProcessTimeline steps={steps} className="mt-14" />
        </div>
        <div className="relative min-h-80 sm:min-h-[28rem] max-lg:order-first">
          <Photo photo={photos.teaRows} sizes="(min-width: 64rem) 42vw, 100vw" />
        </div>
      </section>

      {/* Activities: a plain list between thin lines, with a small photo and the caveat beside it. */}
      <section className="bg-sage-soft py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-20">
          <div>
            <h2 className="text-[clamp(1.9rem,3.2vw,2.75rem)]">Activities we are interested in evaluating</h2>
            <div className="relative mt-8 aspect-[3/2]">
              <Photo photo={photos.mangroveCoast} sizes="(min-width: 64rem) 30vw, 100vw" />
            </div>
            <p className="mt-6 leading-7 text-muted">
              Subject to the applicable methodology, programme rules and eligibility requirements. Not every activity can generate credits in every market.
            </p>
          </div>
          <ul className="grid content-between gap-x-12 sm:grid-cols-2">
            {categories.map((c) => (
              <li key={c} className="border-t border-primary/25 py-5 font-display text-[clamp(1.6rem,2.7vw,2.4rem)] font-bold leading-tight tracking-[-0.015em] text-primary [font-stretch:82%] lg:py-8">{c}</li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Knowledge: appears only once an article is published. */}
      <Suspense fallback={null}>
        <HomeArticles />
      </Suspense>

      <CtaBand
        image={photos.windDusk}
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
