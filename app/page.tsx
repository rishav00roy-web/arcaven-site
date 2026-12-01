import ContactForm from "@/components/ContactForm";
import {
  BOOK_CALL_HREF,
  COMPANY,
  CONTACT,
  DIFFERENCES,
  FAQ,
  SEO,
  SERVICES,
  STEPS,
  TOOLS,
  TRUST,
} from "@/lib/site";

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: COMPANY.name,
    description: SEO.description,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    founder: { "@type": "Person", name: COMPANY.founder },
    areaServed: ["US", "GB"],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

const FACTS = [
  { value: "2 hrs", label: "Reply time on new enquiries, in business hours" },
  { value: "3 days", label: "Free trial on your live inbox" },
  { value: "6+ years", label: "Tier-1 banking and telecom operations leadership" },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="hero wrap" id="top" aria-labelledby="hero-title">
        <h1 id="hero-title">Your Shopify support inbox, answered in US and UK business hours.</h1>
        <p className="lede">
          Dedicated customer support and back-office operations for e-commerce brands, at a fraction of
          local hiring costs.
        </p>
        <div className="actions">
          <a className="button" href="#contact">
            Start your free 3-day trial
          </a>
          <a className="link" href={BOOK_CALL_HREF}>
            Book a 15-min call
          </a>
        </div>
        <p className="trust">Operations leadership at {TRUST.join(", ")}.</p>
      </section>

      <section className="section wrap" aria-label="At a glance">
        <dl className="facts">
          {FACTS.map((f) => (
            <div key={f.value}>
              <dt>{f.value}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section wrap" id="services" aria-labelledby="services-title">
        <div className="section__head">
          <h2 id="services-title">Four jobs we take off your plate</h2>
          <p>
            Stop losing hours to repetitive order tickets, DMs and refund disputes. Arcaven gives US and UK
            e-commerce founders reliable, business-hour customer experience and back-office support.
          </p>
        </div>
        <ol className="list">
          {SERVICES.map((s, i) => (
            <li key={s.id}>
              <span className="list__num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap" id="why" aria-labelledby="why-title">
        <div className="section__head">
          <h2 id="why-title">Built for founders who don&apos;t want to micromanage support</h2>
          <p>
            Unlike generic call centers, Arcaven Solutions is led by a senior operations specialist with 6+
            years of Tier-1 US and UK enterprise experience (JPMorgan Chase, Citi Credit Cards, Three UK, and
            US Healthcare IT).
          </p>
        </div>
        <ul className="list">
          {DIFFERENCES.map((d, i) => (
            <li key={d.title}>
              <span className="list__num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{d.title}</h3>
                <p>{d.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap" id="how" aria-labelledby="how-title">
        <div className="section__head">
          <h2 id="how-title">From first call to a cleared inbox in three steps</h2>
          <p>Works inside {TOOLS.join(", ")}.</p>
        </div>
        <ol className="list">
          {STEPS.map((s) => (
            <li key={s.step}>
              <span className="list__num">{s.step}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap" id="faq" aria-labelledby="faq-title">
        <div className="section__head">
          <h2 id="faq-title">Questions founders ask</h2>
        </div>
        <dl className="faq">
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section wrap" id="contact" aria-labelledby="contact-title">
        <div className="contact">
          <div className="section__head">
            <h2 id="contact-title">{CONTACT.headline}</h2>
            <p>{CONTACT.sub}</p>
            <p>
              <a className="link" href={BOOK_CALL_HREF}>
                Book a 15-min call with {COMPANY.founder}
              </a>
            </p>
            <p className="muted">
              {COMPANY.founder}, former Team Leader &amp; Transition Coach at JPMorgan Chase and Billing
              Dispute Specialist at Citi.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
