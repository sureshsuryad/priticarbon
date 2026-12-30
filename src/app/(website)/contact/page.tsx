import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { GeneralEnquiryForm } from "@/components/forms/general-form";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to Priti Carbon about carbon projects, credits, corporate emissions or a general question. Enquiring is free.",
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
      <PageHero title="Talk to our team" intro="Send a general question or ask for a consultation here. If one of our specific forms fits, use it and we can respond faster." breadcrumbs={[{ label: "Contact" }]} />
      <Section>
        <div className="split">
          <div className="space-y-12">
            <div>
              <h2 className="text-item">Go straight to the right form</h2>
              <ul className="mt-6 border-t border-primary/20">
                {routes.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="group flex min-h-14 items-center justify-between border-b border-primary/20 py-3 font-display text-lead font-medium text-primary">
                      {r.label}
                      <ArrowRight aria-hidden className="size-5 text-muted transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-secondary" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h2 className="text-item">Contact details</h2>
              <p className="flex min-h-11 items-center gap-3"><Mail aria-hidden className="size-5 text-secondary" /><a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center hover:underline">{site.email}</a></p>
              {site.phone && <p className="flex min-h-11 items-center gap-3"><Phone aria-hidden className="size-5 text-secondary" /><a href={`tel:${site.phone.replaceAll(" ", "")}`} className="inline-flex min-h-11 items-center hover:underline">{site.phone}</a></p>}
              {site.whatsapp && <p className="flex min-h-11 items-center gap-3"><MessageCircle aria-hidden className="size-5 text-secondary" /><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:underline">Message us on WhatsApp</a></p>}
              <p className="flex gap-3"><MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-secondary" />{site.address}</p>
            </div>
          </div>
          <GeneralEnquiryForm />
        </div>
      </Section>
    </>
  );
}
