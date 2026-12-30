import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { HeroField } from "@/components/hero/hero-field";
import { Container } from "@/components/layout/container";
import { CarbonLine } from "@/components/motion/carbon-line";
import { GlobeBackdrop } from "@/components/motion/globe";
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
    text: "Know what you emit, which carbon markets may affect you, and what to do first.",
    href: "/services/corporate-carbon-consulting",
    photo: photos.pipes,
  },
  {
    title: "Project developers",
    text: "Find out whether your activity could become a carbon project, and what it would take.",
    href: "/services/carbon-project-development",
    photo: photos.ghatsFields,
  },
  {
    title: "Credit buyers",
    text: "Give us the standard, vintage and volume you need. We look for supply that fits.",
    href: "/buyers",
    photo: photos.windField,
  },
  {
    title: "Credit suppliers",
    text: "Put your project or available credits in front of our team for a private review.",
    href: "/suppliers",
    photo: photos.solarRows,
  },
];

const services = [
  {
    title: "Corporate carbon consulting",
    text: "Measure your Scope 1, 2 and 3 emissions, find the reductions worth making first, and decide where carbon markets fit.",
    href: "/services/corporate-carbon-consulting",
    photo: photos.greenFactory,
  },
  {
    title: "Carbon project development",
    text: "Test whether your idea is feasible, then plan the documents and the steps through validation, registration and verification.",
    href: "/services/carbon-project-development",
    photo: photos.mangroveRoots,
  },
  {
    title: "Buyer and supplier connections",
    text: "We start with what the buyer really needs, review the supply on offer, and look for a genuine fit.",
    href: "/buyers",
    photo: photos.terraces,
  },
];

const steps = [
  { title: "Tell us what you need", description: "Pick the form that fits and share what you have. Enquiring is free." },
  { title: "We review it", description: "Our team reads your submission and asks for anything that is missing." },
  { title: "We talk it through", description: "You hear what is realistic, which markets or programmes may apply, and what is likely to come next." },
  { title: "You decide", description: "If there is a fit, we propose how we can help. If there isn't, we tell you." },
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
  { title: "India: compliance market", text: "Greenhouse-gas emission intensity targets for notified obligated entities." },
  { title: "India: offset mechanism", text: "Eligible non-obligated entities may register projects for potential issuance of Carbon Credit Certificates." },
  { title: "International voluntary markets", text: "Independent standards with third-party validation and verification." },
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
      <CarbonLine />
      <HeroField />

      {/* Why we exist: the statement on white, with a tall photo on the right. */}
      <section data-carbon="why" className="py-section">
        <Container className="grid gap-x-8 gap-y-stack lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 lg:pr-16">
            <h2 className="text-heading">
              Carbon markets can fund real emission reductions. First you have to get through the rules.
            </h2>
            <div className="mt-stack grid gap-6 text-lead text-muted sm:grid-cols-2 sm:gap-12">
              <p>Companies struggle to tell what applies to them. Project owners don&apos;t know whether their activity qualifies. Buyers find it hard to locate suitable supply.</p>
              <p className="text-primary">Our job is to show each of them what is possible, what isn&apos;t, and what to do next.</p>
            </div>
          </div>
          <div className="relative aspect-[3/2] lg:col-span-4 lg:aspect-[4/5]">
            <Photo photo={photos.paddy} sizes="(min-width: 64rem) 33vw, 100vw" />
          </div>
        </Container>
      </section>

      {/* Who we help: full-width rows. The photo shows on hover or keyboard focus, and is always there on touch screens. */}
      <section className="bg-sage-soft py-section">
        <Container>
          <div className="split !gap-y-6 lg:items-end">
            <h2 className="text-heading">Start from where you are</h2>
            <p className="max-w-xl text-lead text-muted">Choose the line that describes you. Each one has its own guide and its own enquiry form.</p>
          </div>
          <ul data-who className="mt-stack border-t border-primary/25">
            {audiences.map((a) => (
              <li key={a.title}>
                <Link
                  href={a.href}
                  className="group relative grid grid-cols-[6.5rem_1fr] gap-x-5 border-b border-primary/25 py-8 hover:z-10 focus-visible:z-10 sm:grid-cols-[12rem_1fr] sm:gap-x-8 lg:min-h-40 lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  <span
                    aria-hidden
                    className="relative row-span-2 block aspect-square overflow-hidden sm:aspect-[3/2] lg:order-last lg:col-span-3 lg:row-span-1 reveal:pointer-events-none reveal:absolute reveal:right-0 reveal:top-1/2 reveal:w-80 reveal:-translate-y-1/2 reveal:scale-95 reveal:opacity-0 reveal:transition-[opacity,scale] reveal:duration-500 reveal:ease-out-expo reveal:group-hover:scale-100 reveal:group-hover:opacity-100 reveal:group-focus-visible:scale-100 reveal:group-focus-visible:opacity-100"
                  >
                    <Photo photo={a.photo} sizes="(min-width: 64rem) 20rem, (min-width: 40rem) 12rem, 6.5rem" />
                  </span>
                  <span className="flex items-center justify-between gap-3 font-display text-[clamp(1.5rem,3.4vw,2.75rem)] font-medium leading-tight tracking-[-0.02em] text-primary transition-colors group-hover:text-secondary lg:col-span-5">
                    {a.title}
                    <ArrowUpRight aria-hidden className="size-5 shrink-0 text-secondary lg:hidden" />
                  </span>
                  <span className="mt-2 max-w-md leading-7 text-muted lg:col-span-4 lg:mt-0 lg:text-lead">{a.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services: one full-width photo stays in place and changes while white panels scroll over it. */}
      <Container className="pb-stack pt-section">
        <h2 className="text-heading">Three ways we can help</h2>
      </Container>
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
        <div className="swap:relative swap:col-start-1 swap:row-start-1">
          {services.map((s) => (
            <article key={s.title} data-panel className="lg:relative lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:items-end lg:py-16">
              <div className="relative h-72 sm:h-96 lg:absolute lg:inset-0 lg:h-auto swap:hidden">
                <Photo photo={s.photo} sizes="100vw" />
              </div>
              <div className="relative -mt-16 mr-edge bg-white sm:mr-16 lg:ml-bleed lg:mr-0 lg:mt-0 lg:w-[38rem]">
                <div className="px-edge pb-16 pt-8 sm:px-10 sm:pt-10 lg:pb-10">
                  <h3 className="text-heading">
                    <Link href={s.href} className="group transition-colors hover:text-secondary">
                      {s.title} <ArrowRight aria-hidden className="inline size-[0.7em] text-secondary transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </h3>
                  <p className="mt-6 text-lead text-muted">{s.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </PhotoSwap>

      {/* The six stages of a credit: big words that grow heavier as the credit becomes real. On desktop a turning globe covers the photo. */}
      <section data-carbon="india" className="on-dark bg-primary text-white">
        <div className="grid lg:grid-cols-[5fr_7fr]">
          <div className="relative isolate flex min-h-[30rem] flex-col justify-end px-edge pb-16 pt-32 lg:pb-section lg:pl-bleed lg:pr-12">
            <div aria-hidden className="absolute inset-0 -z-10">
              <Photo photo={photos.mistyForest} sizes="(min-width: 64rem) 42vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/60 to-primary" />
            </div>
            <GlobeBackdrop headingId="india-first" />
            <h2 id="india-first" className="text-title text-white">India first, with a global view</h2>
            <p className="mt-6 max-w-xl text-lead text-white/90">
              India&apos;s Carbon Credit Trading Scheme is creating new compliance and offset opportunities. International voluntary markets add more. Each has its own rules, and we help you see which ones matter to you.
            </p>
            <ButtonLink href="/carbon-markets" variant="secondary" size="lg" className="mt-8 self-start">Understand carbon markets</ButtonLink>
          </div>
          <div data-carbon="stages" className="px-edge py-16 lg:py-section lg:pl-16 lg:pr-bleed">
            <h3 className="font-sans text-item !font-normal !leading-normal !tracking-normal text-white">
              A potential credit is not an issued credit. Each of these six stages means something different.
            </h3>
            <ol className="mt-10">
              {stages.map((s) => (
                <li key={s.name} className="grid gap-x-8 gap-y-1 border-t border-white/25 py-5 sm:grid-cols-[1.2fr_1fr] sm:items-center">
                  <span data-carbon={s.name === "Retired" ? "retired" : undefined} className={cn("font-display text-[clamp(2.5rem,4.2vw,4rem)] leading-tight tracking-[-0.02em]", s.look)}>{s.name}</span>
                  <span className="leading-6 text-white/80">{s.meaning}</span>
                </li>
              ))}
            </ol>
            <ButtonLink href="/services/carbon-project-development#example" variant="secondary" size="lg" className="mt-8">See a worked example</ButtonLink>
          </div>
        </div>
        <Container>
          <dl className="grid gap-x-12 gap-y-10 border-t border-white/25 py-16 md:grid-cols-3">
            {marketFacts.map((f) => (
              <div key={f.title}>
                <dt className="font-display text-item font-medium">{f.title}</dt>
                <dd className="mt-2 leading-7 text-white/80">{f.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* How it works: the line draws down the left, a tall photo fills the right edge. */}
      <section className="grid lg:grid-cols-[7fr_5fr]">
        <div className="px-edge py-section lg:pl-bleed lg:pr-16">
          <h2 className="text-heading">From first message to clear answer</h2>
          <ProcessTimeline steps={steps} className="mt-stack" />
        </div>
        <div className="relative min-h-80 sm:min-h-[28rem] max-lg:order-first">
          <Photo photo={photos.teaRows} sizes="(min-width: 64rem) 42vw, 100vw" />
        </div>
      </section>

      {/* Activities: a plain list between thin lines, with a small photo and the caveat beside it. */}
      <section className="bg-sage-soft py-section">
        <Container className="split">
          <div>
            <h2 className="text-heading">Activities we want to hear about</h2>
            <div className="relative mt-8 aspect-[3/2]">
              <Photo photo={photos.mangroveCoast} sizes="(min-width: 64rem) 40vw, 100vw" />
            </div>
            <p className="mt-6 max-w-lg leading-7 text-muted">
              Subject to the applicable methodology, programme rules and eligibility requirements. Not every activity can generate credits in every market.
            </p>
            <ButtonLink href="/project-check" variant="secondary" size="lg" className="mt-6">Is my project suitable?</ButtonLink>
          </div>
          <ul className="grid content-between gap-x-8 sm:grid-cols-2">
            {categories.map((c) => (
              <li key={c} className="border-t border-primary/25 py-5 font-display text-row font-medium tracking-[-0.01em] text-primary lg:py-8">{c}</li>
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
        title="Let's find out what is possible"
        actions={
          <>
            <ButtonLink href="/contact" size="lg">Talk to our team</ButtonLink>
            <ButtonLink href="/services/carbon-project-development#enquiry-form" variant="secondary" size="lg">Submit your project</ButtonLink>
          </>
        }
      >
        Tell us where you are starting from. We will review what you send and give you an honest view of it.
      </CtaBand>
    </>
  );
}
