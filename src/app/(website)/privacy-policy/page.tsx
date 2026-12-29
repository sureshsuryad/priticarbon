import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

// DRAFT. Have this reviewed against applicable Indian data protection law
// (including the Digital Personal Data Protection Act, 2023 and its rules)
// before launch. Replace every [bracketed] placeholder.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="[date]">
      <p>
        This policy explains how {site.legalName} (&quot;{site.name}&quot;, &quot;we&quot;) collects and uses personal information through this website.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Information you give us</strong> when you submit an enquiry: your name, work email, phone number, organisation, and the details you provide about your requirements, projects or credits.</li>
        <li><strong>Documents</strong> you choose to upload with a project or supplier submission.</li>
        <li><strong>Technical information</strong> needed to operate and protect the website, such as a one-way hash of your IP address used to prevent spam, and your browser type.</li>
        <li><strong>Usage statistics</strong> collected without cookies, if analytics is enabled, to understand which pages are useful.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To review and respond to your enquiry and to follow up about it.</li>
        <li>To identify potential business opportunities that relate to your enquiry, such as matching a buyer requirement with potential supply.</li>
        <li>To protect the website against spam and misuse.</li>
      </ul>
      <p>We rely on the consent you give when you submit a form. You can withdraw consent at any time by contacting us.</p>
      <h2>Sharing</h2>
      <p>
        We do not sell personal information. We do not share your submission with buyers, suppliers or other third parties without your permission. We use service providers to host the website, store data and documents, and send email; they process information on our behalf. [List providers and their locations.]
      </p>
      <h2>Retention</h2>
      <p>We keep enquiry information for [retention period] after our last contact with you, unless a longer period is required by law, and then delete it.</p>
      <h2>Security</h2>
      <p>Submissions are stored in access-controlled systems. Uploaded documents are kept in private storage and are only available to authorised members of our team.</p>
      <h2>Your rights</h2>
      <p>You may ask to access, correct or erase your personal information, or raise a grievance, by writing to <a href={`mailto:${site.email}`}>{site.email}</a>. [Add Grievance Officer details as required.]</p>
      <h2>Contact</h2>
      <p>{site.legalName}, {site.address}. Email: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
