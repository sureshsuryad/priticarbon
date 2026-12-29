import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { HeroField } from "@/components/hero/hero-field";
import { Container } from "@/components/layout/container";
import { PhotoSwap } from "@/components/motion/scrub";
import { CtaBand } from "@/components/sections/cta-band";
import { ArticlesSkeleton, LatestArticles } from "@/components/sections/latest-articles";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { photos } from "@/content/photos";
import { cn } from "@/lib/utils";

const audiences = [
  {
    title: "Companies",
    text: "Understand your emissions, the carbon markets that may affect you and where support could help.",
    href: "/services/corporate-carbon-consulting",
    cta: "Corporate services",
    photo: photos.powerPlant,
  },
  {
    title: "Project developers",
    text: "Find out what it takes to turn a reduction or removal activity into a carbon project.",
    href: "/services/carbon-project-development",
    cta: "Submit a project enquiry",
    photo: photos.terraces,
  },
  {
    title: "Credit buyers",
    text: "Tell us the credits you need — standard, vintage, volume — and we will look for matching supply.",
    href: "/buyers",
    cta: "Share your requirements",
    photo: photos.windField,
  },
  {
    title: "Credit suppliers",
    text: "Present projects or available credits for private review by our team.",
    href: "/suppliers",
    cta: "Submit supply details",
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

const h2 = "text-[clamp(2.1rem,4.4vw,3.75rem)]";

export default function HomePage() {
  return (
    <>
      <HeroField />

      {/* Why we exist: a tall photo against the left edge, the statement beside it. */}
      <section className="grid lg:grid-cols-[2fr_3fr]">
        <div className="relative min-h-72 sm:min-h-96 lg:min-h-[44rem]">
          <Photo photo={photos.paddy} sizes="(min-width: 64rem) 40vw, 100vw" />
        </div>
        <div className="flex flex-col justify-center px-5 py-16 sm:px-8 sm:py-24 lg:px-16 xl:pl-24 xl:pr-32">
          <h2 className="text-[clamp(1.9rem,3.5vw,3.25rem)] !leading-[1.1]">
            Carbon markets can direct finance to real emission reductions — but they are complex, fast-changing and easy to misunderstand.
          </h2>
          <div className="mt-10 max-w-xl space-y-4 text-lg leading-8 text-muted">
            <p>Companies struggle to know what applies to them, project owners don&apos;t know whether their activity qualifies, and buyers find it hard to locate suitable supply.</p>
            <p className="text-primary">Our mission is to help each of these groups understand their options clearly and act on genuine opportunities.</p>
          </div>
        </div>
      </section>

      {/* Who we help: full-width rows. The photo shows on hover or keyboard focus, and is always there on touch screens. */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 className={h2}>Four journeys, one clear starting point</h2>
            <p className="max-w-lg text-lg leading-8 text-muted">Each group has a different problem, so each has its own page and its own enquiry form.</p>
          </div>
          <ul className="mt-12 border-t border-primary/20">
            {audiences.map((a) => (
              <li key={a.title}>
                <Link
                  href={a.href}
                  className="group relative grid grid-cols-[6.5rem_1fr] gap-x-5 border-b border-primary/20 py-7 hover:z-10 focus-visible:z-10 sm:grid-cols-[12rem_1fr] sm:gap-x-8 lg:min-h-40 lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  <span
                    aria-hidden
                    className="relative row-span-3 block aspect-square overflow-hidden sm:aspect-[4/3] lg:order-last lg:col-span-3 lg:row-span-1 reveal:pointer-events-none reveal:absolute reveal:right-0 reveal:top-1/2 reveal:h-56 reveal:w-72 reveal:-translate-y-1/2 reveal:scale-95 reveal:opacity-0 reveal:transition-[opacity,scale] reveal:duration-500 reveal:ease-out-expo reveal:group-hover:scale-100 reveal:group-hover:opacity-100 reveal:group-focus-visible:scale-100 reveal:group-focus-visible:opacity-100"
                  >
                    <Photo photo={a.photo} sizes="(min-width: 64rem) 20rem, (min-width: 40rem) 12rem, 6.5rem" />
                  </span>
                  <span className="font-display text-[clamp(1.6rem,4vw,3.25rem)] font-bold leading-tight tracking-[-0.015em] text-primary [font-stretch:84%] lg:col-span-5">{a.title}</span>
                  <span className="mt-2 max-w-md leading-7 text-muted lg:col-span-4 lg:mt-0">
                    {a.text}
                    <span className="mt-3 flex items-center gap-2 font-semibold text-primary">
                      <span className="link-draw">{a.cta}</span>
                      <ArrowRight aria-hidden className="size-4 shrink-0" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Services: text scrolls on the left while one tall photo on the right edge changes with it. */}
      <PhotoSwap className="lg:grid lg:grid-cols-2">
        <div className="px-5 pt-20 sm:px-8 sm:pt-28 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16 lg:pt-32">
          <h2 className={h2}>Three areas of service</h2>
          {services.map((s) => (
            <article key={s.title} data-panel className="flex flex-col justify-center py-10 swap:min-h-[78svh]">
              <div className="relative mb-7 aspect-[3/2] overflow-hidden swap:hidden">
                <Photo photo={s.photo} sizes="(min-width: 64rem) 45vw, 100vw" />
              </div>
              <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight [font-stretch:84%]">
                <Link href={s.href} className="link-draw">{s.title}</Link>
              </h3>
              <p className="mt-4 max-w-lg text-lg leading-8 text-muted">{s.text}</p>
              <Link href={s.href} aria-label={`Learn more: ${s.title}`} className="group mt-6 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-primary">
                <span className="link-draw">Learn more</span>
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
        <div aria-hidden className="hidden swap:block">
          <div className="sticky top-[4.5rem] h-[calc(100svh-4.5rem)] overflow-hidden bg-sage">
            {services.map((s, i) => (
              <div key={s.title} data-photo className={cn("absolute inset-0", i > 0 && "opacity-0")}>
                <Photo photo={s.photo} sizes="50vw" />
              </div>
            ))}
          </div>
        </div>
      </PhotoSwap>

      {/* How it works: a wide strip of tea rows, then the line that draws. */}
      <section className="bg-sage-soft pb-20 sm:pb-28">
        <div className="relative h-56 sm:h-72 lg:h-[22rem]">
          <Photo photo={photos.teaRows} sizes="100vw" />
        </div>
        <Container className="pt-14 sm:pt-20">
          <h2 className={cn(h2, "mx-auto text-center")}>A simple, honest process</h2>
          <ProcessTimeline steps={steps} className="mt-14" />
        </Container>
      </section>

      {/* Market overview: the heading sits on the forest photo, the facts run along the bottom. */}
      <section className="on-dark relative isolate overflow-hidden bg-primary text-white">
        <div aria-hidden className="absolute inset-0 -z-10">
          <Photo photo={photos.mistyForest} sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/70 to-primary" />
        </div>
        <Container className="pb-14 pt-28 sm:pt-40 lg:pt-56">
          <p className="font-semibold text-accent-light">Carbon market overview</p>
          <h2 className="mt-4 max-w-3xl text-[clamp(2.4rem,5.6vw,5rem)] text-white">India first, with a global view</h2>
          <div className="mt-6 flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-2xl text-lg leading-8 text-white/85">
              India&apos;s Carbon Credit Trading Scheme is creating new compliance and offset opportunities. International voluntary markets add further options — each with its own rules, standards and eligibility requirements.
            </p>
            <ButtonLink href="/carbon-markets" variant="secondary" size="lg" className="shrink-0">Understand carbon markets</ButtonLink>
          </div>
          <dl className="mt-16 grid gap-x-10 gap-y-8 border-t border-white/30 pt-8 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
            {marketFacts.map((f) => (
              <div key={f.title}>
                <dt className="font-display text-xl font-bold [font-stretch:86%]">{f.title}</dt>
                <dd className="mt-2 leading-7 text-white/75">{f.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Project categories: one run of large names, with a small photo and the caveat beside it. */}
      <section className="py-20 sm:py-28 lg:py-36">
        <Container className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-20">
          <div>
            <h2 className="max-w-xl text-2xl sm:text-3xl">Activities we are interested in evaluating</h2>
            <ul className="mt-8 flex flex-wrap gap-x-[0.22em] font-display text-[clamp(2rem,5.2vw,4.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-secondary [font-stretch:80%]">
              {categories.map((c, i) => (
                <li key={c}>{c}{i < categories.length - 1 && <span aria-hidden>,</span>}</li>
              ))}
            </ul>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:block lg:self-end">
            <div className="relative aspect-[4/3]">
              <Photo photo={photos.mangroveCoast} sizes="(min-width: 64rem) 20rem, (min-width: 40rem) 50vw, 100vw" />
            </div>
            <div>
              <p className="leading-7 text-muted lg:mt-6">
                Subject to the applicable methodology, programme rules and eligibility requirements. Not every activity can generate credits in every market.
              </p>
              <Link href="/services/carbon-project-development" className="group mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary">
                <span className="link-draw">Submit a project enquiry</span>
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Knowledge: a framed photo with the heading set over its lower corner, articles underneath. */}
      <section className="bg-white py-20 sm:py-28">
        <Container className="max-w-5xl">
          <div className="relative aspect-[4/3] sm:aspect-[5/2]">
            <Photo photo={photos.cropRows} sizes="(min-width: 64rem) 64rem, 100vw" />
          </div>
          <div className="relative -mt-12 mr-6 flex flex-col items-start gap-6 bg-white pr-6 pt-7 sm:-mt-20 sm:mr-24 sm:pr-10">
            <h2 className={h2}>Learn how carbon markets work</h2>
            <ButtonLink href="/knowledge" variant="secondary">All articles</ButtonLink>
          </div>
          <div className="mt-12">
            <Suspense fallback={<ArticlesSkeleton />}>
              <LatestArticles />
            </Suspense>
          </div>
        </Container>
      </section>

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
