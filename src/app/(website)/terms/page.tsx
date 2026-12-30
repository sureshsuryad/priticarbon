import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/sections/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms for using the Priti Carbon website: general information only, with no exchange, registry or trading services.",
};

// DRAFT. Have these terms reviewed by a qualified lawyer before launch. The blanks are filled in src/lib/site.ts.
export default function TermsPage() {
  return (
    <LegalPage title="Terms and conditions">
      <p>By using this website you agree to these terms. If you do not agree, please do not use the website.</p>
      <h2>About this website</h2>
      <p>
        This website is operated by {site.legalName}. It provides general information about carbon markets and lets you submit enquiries to {site.name}.
      </p>
      <h2>No exchange, registry or trading services</h2>
      <p>
        {site.name} is not a carbon-credit exchange, registry or validation/verification body. This website does not offer the purchase, sale, transfer or retirement of carbon credits or Carbon Credit Certificates, and nothing on it is an offer to buy or sell any credit.
      </p>
      <h2>Information only</h2>
      <p>
        Content on this website is general information and is not legal, financial, tax or investment advice. Carbon market rules change; you should check official sources and take professional advice before making decisions. Our <Link href="/disclaimer">disclaimer</Link> says more about this.
      </p>
      <h2>Enquiries and submissions</h2>
      <ul>
        <li>Submitting an enquiry is free. It does not create a contract or any obligation on either side.</li>
        <li>A preliminary review by {site.name} is not a confirmation of eligibility, registration, credit issuance or the availability of credits.</li>
        <li>You confirm that information and documents you submit are accurate and that you are entitled to share them.</li>
        <li>You keep your rights in what you submit. You allow us to use it to review and respond to your enquiry.</li>
      </ul>
      <h2>Paid work</h2>
      <p>If we agree to work together, a separate written agreement will set out the work, the fees and the terms. These website terms do not replace it.</p>
      <h2>Acceptable use</h2>
      <p>You must not misuse the website, including by submitting false information, uploading harmful files, attempting to gain unauthorised access, or interfering with its operation.</p>
      <h2>Our content</h2>
      <p>
        The {site.name} name, logo, text and design belong to us or are used with permission. You may view, print and share pages for your own reference if you credit {site.name}. Please ask before you republish or sell any of it. Photographs come from Unsplash and are covered by its licence.
      </p>
      <h2>Links to other websites</h2>
      <p>We link to other websites because they may be useful. We do not control them and are not responsible for their content.</p>
      <h2>Availability</h2>
      <p>We try to keep the website available and accurate, but we do not promise that it will always be online or free of errors. We may change or remove any part of it.</p>
      <h2>Liability</h2>
      <p>{site.legal.liability}</p>
      <h2>Privacy</h2>
      <p>Our <Link href="/privacy-policy">privacy policy</Link> and <Link href="/cookie-policy">cookie policy</Link> explain how we handle personal information and what the website stores on your device.</p>
      <h2>Changes to these terms</h2>
      <p>We may update these terms. The new version applies from the date shown at the top of this page.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India. {site.legal.jurisdiction}</p>
      <h2>Contact</h2>
      <p>{site.legalName}, {site.address}. Email: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
