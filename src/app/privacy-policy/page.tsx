import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { POLICY_LAST_UPDATED } from "@/lib/legal";
import { legalIdentity } from "@/components/CompanyDetails";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Prestige Carry Limited collects, uses and protects personal information submitted through this website.",
  path: "/privacy-policy",
});

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      updated={POLICY_LAST_UPDATED}
      intro="We respect your privacy. This policy explains what information we collect through this website, how we use it and the choices you have."
    >
      <h2>1. Who we are</h2>
      <p>
        This website is operated by {legalIdentity(site.name)} (“we”, “us” or “our”), a digital services agency
        providing digital marketing, website development and graphic design services. We are responsible for the
        personal information collected through this website. For any privacy-related questions, you can contact
        us at {mail}.
      </p>

      <h2>2. Information we collect</h2>
      <h3>Information you provide</h3>
      <p>When you contact us through our website form or by email, we may collect:</p>
      <ul>
        <li>Your full name and email address;</li>
        <li>Your company name (optional);</li>
        <li>The service you are interested in and your project budget range (optional);</li>
        <li>Any other information you choose to include in your message.</li>
      </ul>
      <h3>Information collected automatically</h3>
      <p>
        Like most websites, our hosting provider may automatically record technical information such as your IP
        address, browser type, device information and pages visited, for security and performance purposes. We do not currently
        use analytics or advertising tracking tools on this website.
      </p>

      <h2>3. How we use your information</h2>
      <ul>
        <li>To respond to your enquiries and communicate with you about potential or ongoing projects;</li>
        <li>To prepare proposals and provide the services you request;</li>
        <li>To operate, maintain, secure and improve our website;</li>
        <li>To prevent spam, fraud and misuse of our contact form;</li>
        <li>To comply with applicable legal obligations.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>4. Legal basis for processing</h2>
      <p>
        Where applicable data protection laws require a legal basis, we generally process your information on the
        basis of your consent, to take steps at your request before entering into a contract, for our legitimate
        interests in running our business and responding to enquiries, or to comply with legal obligations.
      </p>

      <h2>5. Sharing your information</h2>
      <p>We may share information only with trusted service providers who help us operate our business, such as:</p>
      <ul>
        <li>Website hosting providers;</li>
        <li>Email delivery services used to deliver contact form submissions to our inbox;</li>
        <li>Email and productivity providers we use to communicate with you.</li>
      </ul>
      <p>
        These providers may only use your information to provide services to us. We may also disclose information if
        required by law or to protect our rights.
      </p>

      <h2>6. Cookies</h2>
      <p>
        This website does not use advertising or analytics cookies by default. If we introduce such tools in the
        future, we will update this policy and, where required, ask for your consent.
      </p>

      <h2>7. Data retention</h2>
      <p>
        We keep enquiry information only for as long as necessary to respond to you, manage any resulting business
        relationship and meet legal or accounting obligations. Enquiries that do not lead to a project are normally
        deleted within 24 months. Records relating to client projects, contracts and invoices are kept for as long as
        tax and accounting laws require.
      </p>

      <h2>8. Data security</h2>
      <p>
        We take reasonable technical and organisational measures to protect your information. However, no method of
        transmission over the internet or electronic storage is completely secure.
      </p>

      <h2>9. Your rights</h2>
      <p>Depending on where you live, you may have the right to:</p>
      <ul>
        <li>Access the personal information we hold about you;</li>
        <li>Request correction or deletion of your information;</li>
        <li>Object to or restrict certain processing;</li>
        <li>Withdraw consent where processing is based on consent;</li>
        <li>Lodge a complaint with a relevant data protection authority.</li>
      </ul>
      <p>To exercise any of these rights, please contact us at {mail}.</p>

      <h2>10. International transfers</h2>
      <p>
        Our service providers may process information in countries other than your own. Where required, we rely on
        appropriate safeguards offered by those providers, such as standard contractual protections, to keep your
        information protected.
      </p>

      <h2>11. Children’s privacy</h2>
      <p>
        Our website and services are intended for businesses and adults. We do not knowingly collect personal
        information from children.
      </p>

      <h2>12. Third-party links</h2>
      <p>
        Our website may contain links to other websites. We are not responsible for the privacy practices of those
        websites and encourage you to read their policies.
      </p>

      <h2>13. Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. The latest version will always be available on this page,
        with the “Last updated” date shown above.
      </p>

      <h2>14. Contact us</h2>
      <p>If you have any questions about this Privacy Policy or how we handle your information, please email {mail}.</p>
    </LegalPage>
  );
}
