import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { company, site } from "@/lib/site";
import { POLICY_LAST_UPDATED } from "@/lib/legal";
import { legalIdentity } from "@/components/CompanyDetails";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: "The terms governing use of the Prestige Carry Limited website and the general basis on which we provide services.",
  path: "/terms-of-service",
});

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      path="/terms-of-service"
      updated={POLICY_LAST_UPDATED}
      intro="Please read these terms carefully. They explain the rules for using our website and the general basis on which we provide our services."
    >
      <h2>1. About these terms</h2>
      <p>
        These Terms of Service (“Terms”) govern your use of the website operated by {legalIdentity(site.name)} (“we”, “us” or “our”)
        and set out the general terms on which we provide digital marketing, website development and graphic design
        services. By using this website, you agree to these Terms.
      </p>

      <h2>2. Use of this website</h2>
      <ul>
        <li>You may use this website for lawful purposes only.</li>
        <li>You must not attempt to gain unauthorised access to the website, its servers or related systems.</li>
        <li>You must not use the contact form to send spam, malicious content or unlawful material.</li>
        <li>We may update, suspend or withdraw any part of the website at any time without notice.</li>
      </ul>

      <h2>3. Website content</h2>
      <p>
        Content on this website is provided for general information only and does not constitute professional advice.
        While we aim to keep information accurate and up to date, we make no guarantees regarding its completeness or
        accuracy.
      </p>

      <h2>4. Our services</h2>
      <p>
        The specific scope, deliverables, timelines, fees and payment terms for any project will be set out in a
        written proposal, quotation or agreement (“Project Agreement”). If there is any conflict between these Terms
        and a Project Agreement, the Project Agreement will take precedence.
      </p>
      <h3>Quotes and proposals</h3>
      <p>
        Quotes are based on the information provided at the time and may change if the project scope changes. Unless
        stated otherwise, quotes are valid for 30 days from the date they are issued.
      </p>
      <h3>Client responsibilities</h3>
      <p>
        To deliver projects on time, we rely on clients to provide accurate information, content, materials, access
        and feedback promptly. Delays in providing these may affect timelines.
      </p>
      <h3>Results</h3>
      <p>
        Digital marketing outcomes — including search rankings, traffic, engagement, leads and sales — depend on many
        factors outside our control, such as search engine and platform algorithms, market conditions and competition.
        We do not guarantee specific results.
      </p>

      <h2>5. Fees and payment</h2>
      <p>
        Fees, deposits, payment schedules and accepted payment methods will be specified in each Project Agreement.
        Advertising spend on third-party platforms is typically paid by the client directly to the platform unless
        otherwise agreed. Invoices are payable within 14 days of the invoice date unless the Project Agreement says
        otherwise. We may pause work on a project while an invoice is overdue.
      </p>

      <h2>6. Intellectual property</h2>
      <p>
        Unless otherwise agreed in writing, ownership of final approved deliverables created specifically for you
        transfers to you upon full payment. We retain ownership of our pre-existing materials, tools, methods and any
        unused concepts. Third-party assets (such as fonts, stock images, plugins or themes) remain subject to their
        own licence terms. We may display completed work in our portfolio unless you ask us not to.
      </p>
      <p>
        All content on this website, including text, graphics and design, belongs to {site.name} or its licensors and
        may not be reproduced without permission.
      </p>

      <h2>7. Third-party services</h2>
      <p>
        Projects may involve third-party platforms such as hosting providers, Shopify, WordPress, Google Ads or Meta.
        Your use of those platforms is subject to their own terms, and we are not responsible for their availability,
        policies or changes.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, we are not liable for any indirect, incidental or consequential loss,
        or for any loss of profits, revenue or data, arising from the use of this website or our services. Nothing in
        these Terms limits liability that cannot be limited under applicable law. Our total liability in connection
        with any project is limited to the fees you have paid for that project.
      </p>

      <h2>9. Cancellation and termination</h2>
      <p>
        Either party may cancel a project by giving written notice by email. You will pay for work completed up to the
        date of cancellation. Full details, including how deposits and refunds are handled, are set out in our{" "}
        <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>.
      </p>

      <h2>10. Privacy</h2>
      <p>
        Our use of personal information is described in our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>11. Governing law</h2>
      <p>
        {company.registeredIn
          ? `These Terms are governed by the laws of ${company.registeredIn}, and any disputes will be subject to the courts of ${company.registeredIn}, unless otherwise required by law.`
          : `These Terms are governed by the laws of the country in which ${site.name} is registered, and any disputes will be subject to the courts of that country, unless otherwise required by law.`}
      </p>

      <h2>12. Changes to these terms</h2>
      <p>
        We may revise these Terms from time to time. The latest version will always be published on this page with the
        “Last updated” date shown above.
      </p>

      <h2>13. Contact</h2>
      <p>If you have any questions about these Terms, please contact us at {mail}.</p>
    </LegalPage>
  );
}
