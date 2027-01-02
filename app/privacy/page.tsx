import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { COMPANY } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy | Arcaven Solutions",
  description:
    "What Arcaven Solutions collects through this website and its services, why, who it is shared with, and your rights.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy" updated="3 January 2027">
      <p>
        This policy explains what {COMPANY.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects when you use this website or
        work with us, why, and what you can ask us to do with it. We are based in India and serve businesses in the
        United States, United Kingdom, Canada, Australia, New Zealand, Ireland and other English-speaking markets.
      </p>
      <p>
        Questions or requests: <a href={`mailto:${COMPANY.email}`}>{COMPANY.desk}</a>.
      </p>

      <h2>What we collect on this website</h2>
      <ul>
        <li>
          <strong>Messages you send us.</strong> The contact form does not send anything to our servers. It opens your own
          email app with your details filled in; we only receive what you choose to send. That email holds your email address and
          your answers about the help you need, where customers reach you, your message volume and when you need cover.
        </li>
        <li>
          <strong>AI chat and the live demo.</strong> What you type is passed through our server to Groq, Inc., which
          generates the reply. We do not store your conversations. Groq processes them under its own terms. Please do not
          type passwords, card numbers or your customers&rsquo; personal details into the chat.
        </li>
        <li>
          <strong>Abuse protection.</strong> To limit how many chat messages one visitor can send, our server keeps your IP
          address in memory for up to 24 hours. It is not written to a database or used for anything else.
        </li>
        <li>
          <strong>Visit statistics.</strong> We use Vercel Web Analytics, which counts page views without cookies and
          without following you to other sites. Our host, Vercel, also keeps standard server logs.
        </li>
        <li>
          <strong>Your browser.</strong> We set no cookies. Your browser keeps up to three small notes: whether you closed
          the &ldquo;Ask our AI&rdquo; tip, whether the page switched to a lighter display mode on a slower device, and
          whether you turned off visit counting by adding <code>?count=off</code> to a page address. None is sent to us.
        </li>
      </ul>

      <h2>Why we use it</h2>
      <p>
        To answer your enquiry and quote for our services (steps you ask for before a contract), to keep the site and chat
        working and free of abuse, and to understand which pages are useful (our legitimate interests). We do not sell
        personal data, and we do not use it for advertising.
      </p>

      <h2>Your customers&rsquo; data, when we work for you</h2>
      <p>
        When we provide support for your brand, you decide what happens to your customers&rsquo; data, and we act only on
        your instructions. Our agents work inside your own virtual desktop (VDI) or cloud workspace, and no customer or order
        data is stored on our machines or servers. See <a href="/security">Data Security &amp; GDPR</a> for how this works.
      </p>

      <h2>Who else handles data</h2>
      <ul>
        <li>Vercel Inc. (United States): hosting and visit statistics.</li>
        <li>Groq, Inc. (United States): replies in the AI chat and demo.</li>
        <li>Our email provider, for messages you send us.</li>
      </ul>
      <p>
        These providers may process data outside your country, including in the United States and India. Where UK or EU
        law applies, we rely on recognised safeguards such as the European Commission&rsquo;s Standard Contractual Clauses.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Enquiry emails: as long as we need to reply and follow up, and for the length of any working relationship that
        follows, plus any period the law requires. Chat messages: not kept by us. IP addresses for abuse protection: up to
        24 hours.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live (for example under the UK or EU GDPR, or India&rsquo;s Digital Personal Data Protection
        Act, 2023), you can ask to see, correct or delete your personal data, object to or restrict how we use it, or take a
        copy. Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.desk}</a> and we will reply within one month. You may also
        complain to your local data protection authority.
      </p>

      <h2>Children</h2>
      <p>This site and our services are for businesses. They are not meant for anyone under 18.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update the date at the top of this page.</p>
    </LegalPage>
  );
}
