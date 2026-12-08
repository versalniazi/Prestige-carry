import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { legalIdentity } from "@/components/CompanyDetails";
import { pageMetadata } from "@/lib/seo";
import { POLICY_LAST_UPDATED } from "@/lib/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Refund & Cancellation Policy",
  description:
    "How cancellations, deposits and refunds work for digital marketing, website development and graphic design services from Prestige Carry Limited.",
  path: "/refund-policy",
});

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      path="/refund-policy"
      updated={POLICY_LAST_UPDATED}
      intro="We want every client to feel confident working with us. This policy explains how cancellations, deposits and refunds work for our services."
    >
      <h2>1. Overview</h2>
      <p>
        This policy applies to services provided by {legalIdentity(site.name)} (“we”, “us” or “our”). Because our
        services are custom work carried out by people over time, refunds are based on how much work has been done.
        If a signed proposal or Project Agreement contains different terms, those terms apply to that project.
      </p>

      <h2>2. Before work begins</h2>
      <ul>
        <li>You can cancel at any time before we start work by emailing {mail}.</li>
        <li>If you cancel within 7 days of paying a deposit and no work has started, we will refund the deposit in full.</li>
        <li>After work has started, the deposit covers the time spent on planning and initial work and is not refundable.</li>
      </ul>

      <h2>3. Cancelling a project in progress</h2>
      <p>You can cancel a project at any stage by giving us written notice by email. When you cancel:</p>
      <ul>
        <li>You pay for all work completed up to the date we receive your notice.</li>
        <li>
          If you have paid more than the value of the work completed, we refund the difference within 14 days.
        </li>
        <li>We send you the work completed so far, once it has been paid for.</li>
      </ul>

      <h2>4. Website development and graphic design</h2>
      <ul>
        <li>Projects are usually split into stages, such as concept, design, development and launch.</li>
        <li>Once you approve a stage, the payment for that stage is not refundable.</li>
        <li>
          Final files, finished designs and live websites cannot be returned once delivered and approved, so payments
          for them are not refundable.
        </li>
        <li>
          Revisions included in your proposal are free of charge. If you are unhappy with the work, please tell us
          first and we will do our best to put it right.
        </li>
      </ul>

      <h2>5. Digital marketing and monthly services</h2>
      <ul>
        <li>
          Monthly services, such as social media management, SEO and ad campaign management, can be cancelled with 30
          days’ written notice.
        </li>
        <li>Fees for a month that has already started are not refundable.</li>
        <li>
          Advertising spend paid to platforms such as Google or Meta is controlled by those platforms and cannot be
          refunded by us. Any unused balance held by a platform stays in your ad account.
        </li>
        <li>
          Marketing results depend on many factors outside our control, so we cannot offer refunds based on rankings,
          traffic, leads or sales.
        </li>
      </ul>

      <h2>6. Third-party costs</h2>
      <p>
        Costs we pay to third parties on your behalf, such as domain names, hosting, premium themes, plugins, fonts or
        stock images, are not refundable once purchased. These items are normally registered in your name.
      </p>

      <h2>7. If we cancel</h2>
      <p>
        If we have to cancel a project for reasons within our control, we will refund any payment for work we have not
        completed.
      </p>

      <h2>8. How to request a refund</h2>
      <p>
        Email {mail} with your name, the project name and the reason for your request. We will reply within 5 business
        days. Approved refunds are made to the original payment method within 14 days. Your bank may take a few extra
        days to show the money in your account.
      </p>

      <h2>9. Related policies</h2>
      <p>
        Please also read our <Link href="/terms-of-service">Terms of Service</Link> and{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
