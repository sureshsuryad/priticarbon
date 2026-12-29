import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use" };

// DRAFT. Have these terms reviewed by a qualified lawyer before launch.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="[date]">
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
        Content on this website is general information and is not legal, financial, tax or investment advice. Carbon market rules change; you should check official sources and take professional advice before making decisions.
      </p>
      <h2>Enquiries and submissions</h2>
      <ul>
        <li>Submitting an enquiry does not create a contract or any obligation on either side.</li>
        <li>A preliminary review by {site.name} is not a confirmation of eligibility, registration, credit issuance or the availability of credits.</li>
        <li>You confirm that information and documents you submit are accurate and that you are entitled to share them.</li>
      </ul>
      <h2>Acceptable use</h2>
      <p>You must not misuse the website, including by submitting false information, attempting to gain unauthorised access, or interfering with its operation.</p>
      <h2>Liability</h2>
      <p>[Limitation of liability clause to be drafted by counsel.]</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India. [Specify jurisdiction.]</p>
      <h2>Contact</h2>
      <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
    </LegalPage>
  );
}
