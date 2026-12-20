import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { COMPANY } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Terms of Service | Arcaven Solutions",
  description:
    "The terms for using the Arcaven Solutions website and for our customer support services: pilots, billing, notice and data.",
  path: "/terms",
});

export default function Terms() {
  return (
    <LegalPage title="Terms of Service" path="/terms" updated="7 December 2026">
      <p>
        These terms apply to this website and to the customer support services {COMPANY.name} (&ldquo;we&rdquo;,
        &ldquo;us&rdquo;) provides to businesses (&ldquo;you&rdquo;). Your signed quote or order form sets out the seats,
        channels, hours and price for your account. If it conflicts with these terms, the quote or order form wins.
      </p>

      <h2>Using this website</h2>
      <ul>
        <li>Prices on this site are examples. Your price is the one in your written quote.</li>
        <li>
          Replies in the AI chat and the live demo are written by AI to show how each plan works. They can be wrong and are
          not an offer or a commitment from us.
        </li>
        <li>Please do not misuse the site, overload the chat, or try to reach parts of it that are not public.</li>
      </ul>

      <h2>Pilot and term</h2>
      <p>
        Most accounts start with a one-month paid pilot. After the pilot, the service continues month to month. There is no
        long-term lock-in: either side can end the service with 30 days&rsquo; written notice, by email.
      </p>

      <h2>Fees and payment</h2>
      <ul>
        <li>Fees are billed monthly in advance, at the start of each billing cycle.</li>
        <li>One-time setup fees are billed before setup work starts.</li>
        <li>We accept Wise, Payoneer and bank wire transfer. Each side pays its own bank and transfer charges.</li>
        <li>Fees exclude any taxes that apply. If an invoice is unpaid when due, we may pause the service after notice.</li>
        <li>
          If an invoice is still unpaid 2 business days after its due date, AI agent services pause until payment is
          received.
        </li>
        <li>We will give you at least 30 days&rsquo; notice of any price change.</li>
      </ul>

      <h2>What you provide</h2>
      <ul>
        <li>
          Access for our agents through your own virtual desktop (VDI), cloud workspace and helpdesk, with permissions you
          set and can remove at any time.
        </li>
        <li>Your SOPs, FAQs, templates and policies, kept in your own systems for our agents to follow.</li>
        <li>A lawful basis to share your customers&rsquo; data with us for support, and accurate instructions.</li>
      </ul>

      <h2>What we provide</h2>
      <ul>
        <li>Vetted agents dedicated to your queues, under signed confidentiality agreements.</li>
        <li>
          Work done with reasonable skill and care, following your instructions and brand voice, and handled as described in{" "}
          <a href="/security">Data Security &amp; GDPR</a>.
        </li>
        <li>A Data Processing Agreement whenever your customers&rsquo; personal data is involved.</li>
      </ul>

      <h2>Confidentiality</h2>
      <p>
        Each side keeps the other&rsquo;s non-public information confidential, uses it only to deliver or receive the
        service, and returns or deletes it when the service ends. This lasts after the service ends.
      </p>

      <h2>Ownership</h2>
      <p>
        Your data, content and customer conversations stay yours. We keep our own know-how, methods and tools. Parts of this
        website use open-source software, credited in the footer.
      </p>

      <h2>Liability</h2>
      <p>
        Neither side is liable for indirect or consequential losses, such as lost profits. Except for breaches of
        confidentiality or data protection, or where the law does not allow a limit, our total liability is limited to the
        fees you paid us in the three months before the claim.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, and the courts of India have jurisdiction over any dispute.</p>

      <h2>Changes and contact</h2>
      <p>
        We may update these terms and will change the date at the top when we do. Changes that affect an active account
        apply after 30 days&rsquo; notice. Questions: <a href={`mailto:${COMPANY.email}`}>{COMPANY.desk}</a>.
      </p>
    </LegalPage>
  );
}
