import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";
import { COMPANY } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Data Security & GDPR | Arcaven Solutions",
  description:
    "How Arcaven Solutions handles client data: agents work inside your VDI or cloud workspace, zero local data storage, NDAs and GDPR processor terms.",
  path: "/security",
});

export default function Security() {
  return (
    <LegalPage title="Data Security & GDPR" path="/security" updated="7 December 2026">
      <p>
        Your customers&rsquo; data stays in your systems. Our agents work inside your environment, under your controls, and
        nothing is copied out to ours. This page is written for security reviews; ask us for anything it does not cover.
      </p>

      <h2>Zero local data storage</h2>
      <ul>
        <li>
          Agents connect only through your virtual desktop (VDI) or cloud workspace. No customer or order data is stored on
          our computers, phones or servers.
        </li>
        <li>We do not download, export, screenshot or copy customer data out of your environment.</li>
        <li>
          Your SOPs, FAQs and templates stay in your own systems too. Agents read them there; we do not keep copies.
        </li>
      </ul>

      <h2>Access you control</h2>
      <ul>
        <li>You create the accounts, choose the permissions and can remove access at any time.</li>
        <li>We ask for the least access each role needs, one named login per agent, so every action is traceable.</li>
        <li>When an agent leaves your account or the service ends, you remove their access; we confirm it in writing.</li>
      </ul>

      <h2>Agent devices</h2>
      <ul>
        <li>No screenshot or screen-recording tools are installed on agent machines.</li>
        <li>Agent machines are protected against keyloggers and other spyware.</li>
        <li>Agents connect only over secured Wi-Fi networks, never public or open Wi-Fi.</li>
      </ul>

      <h2>People</h2>
      <ul>
        <li>Every agent is vetted and dedicated to your queues, not shared across clients.</li>
        <li>Every agent signs a non-disclosure agreement before starting.</li>
        <li>Agents follow a clean-desk policy: no notes, photos or recordings of customer data.</li>
      </ul>

      <h2>SOC-ready by design</h2>
      <p>
        Because the work happens inside your environment, it falls under the controls you already run: your access reviews,
        logging, device policies and audit trail. That makes us straightforward to include in a SOC 2 or ISO 27001 scope.{" "}
        {COMPANY.name} does not hold its own SOC 2 report or ISO certification today.
      </p>

      <h2>GDPR and UK GDPR</h2>
      <ul>
        <li>
          For your customers&rsquo; data, you are the controller and we are the processor. We process it only on your
          documented instructions.
        </li>
        <li>
          We sign a Data Processing Agreement (Article 28) with every client whose customer data we handle, including
          Standard Contractual Clauses for transfers outside the UK and EU.
        </li>
        <li>We help you answer your customers&rsquo; requests to access, correct or delete their data.</li>
        <li>
          If we become aware of a personal data breach affecting your data, we tell you without undue delay, with what we
          know, so you can meet your own reporting duties.
        </li>
        <li>At the end of the service, access is removed and nothing remains with us to return or delete.</li>
      </ul>

      <h2>Other laws</h2>
      <p>
        We follow the same approach for India&rsquo;s Digital Personal Data Protection Act, 2023 and for US state privacy
        laws: we act on your instructions, and the data stays with you.
      </p>

      <h2>Security questions</h2>
      <p>
        For questionnaires, a DPA or anything else for your review, email{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.desk}</a>. How this website itself handles visitor data is in our{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>
    </LegalPage>
  );
}
