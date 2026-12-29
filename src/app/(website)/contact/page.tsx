import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { GeneralEnquiryForm } from "@/components/forms/general-form";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact PritiCarbon for general enquiries and consultation requests.",
};

const routes = [
  { href: "/services/corporate-carbon-consulting#enquiry-form", label: "Corporate services enquiry" },
  { href: "/services/carbon-project-development#enquiry-form", label: "Project enquiry" },
  { href: "/buyers#enquiry-form", label: "Buyer requirements" },
  { href: "/suppliers#enquiry-form", label: "Supplier submission" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch" intro="For general questions and consultation requests. If your enquiry fits one of our specific forms, using it helps us respond faster." breadcrumbs={[{ label: "Contact" }]} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold">Specific enquiries</h2>
              <ul className="mt-5 border-t border-primary/20">
                {routes.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="group flex min-h-14 items-center justify-between border-b border-primary/20 py-3 font-display text-xl font-bold text-primary [font-stretch:86%]">
                      {r.label}
                      <ArrowRight aria-hidden className="size-5 text-muted transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-secondary" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3 text-[0.9375rem]">
              <h2 className="text-xl font-bold">Contact details</h2>
              <p className="flex gap-3"><Mail aria-hidden className="size-5 text-secondary" /><a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a></p>
              <p className="flex gap-3"><MapPin aria-hidden className="size-5 text-secondary" />{site.address}</p>
            </div>
          </div>
          <GeneralEnquiryForm />
        </div>
      </Section>
    </>
  );
}
