import ContactForm from "@/components/ContactForm";
import CoverageClock from "@/components/CoverageClock";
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
  { value: "2", unit: "hrs", label: "Reply time on new enquiries, in business hours" },
  { value: "3", unit: "days", label: "Free trial on your live inbox, before any retainer" },
  { value: "6+", unit: "years", label: "Tier-1 banking and telecom operations leadership" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="wrap hero__grid">
          <p className="kicker hero__kicker">Customer support and back-office for Shopify brands</p>
          <h1 id="hero-title" className="display">
            Your Shopify support inbox, answered in <em>US and UK</em> business hours.
          </h1>
          <div className="hero__side">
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
          </div>
          <div className="hero__desk">
            <CoverageClock />
            <p className="trust">
              <span className="kicker">Operations leadership at</span>
              {TRUST.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </p>
          </div>
        </div>
      </section>

      <section className="band" aria-label="At a glance">
        <dl className="wrap facts">
          {FACTS.map((f) => (
            <div key={f.label}>
              <dt>
                {f.value}
                <span>{f.unit}</span>
              </dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section" id="services" aria-labelledby="services-title">
        <div className="wrap split">
          <div className="split__aside">
            <p className="kicker">Services</p>
            <h2 id="services-title" className="title">
              Four jobs we take off your plate
            </h2>
            <p className="muted">
              Stop losing hours to repetitive order tickets, DMs and refund disputes.
            </p>
            <a className="link" href="#contact">
              Try all four free for 3 days
            </a>
          </div>
          <ol className="services">
            {SERVICES.map((s, i) => (
              <li key={s.id}>
                <span className="services__num">{pad(i + 1)}</span>
                <h3>{s.name}</h3>
                <p className="services__specs">{s.specs}</p>
                <p className="services__desc">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--rule" id="why" aria-labelledby="why-title">
        <div className="wrap">
          <p className="kicker">Why Arcaven</p>
          <h2 id="why-title" className="title title--wide">
            Built for founders who don&apos;t want to micromanage support
          </h2>
          <blockquote className="statement">
            <p>
              Unlike generic call centers, Arcaven Solutions is led by a senior operations specialist with{" "}
              <em>6+ years of Tier-1 US and UK enterprise experience</em>: JPMorgan Chase, Citi Credit Cards,
              Three UK, and US Healthcare IT.
            </p>
          </blockquote>
          <ul className="reasons">
            {DIFFERENCES.map((d, i) => (
              <li key={d.title}>
                <span className="kicker">{pad(i + 1)}</span>
                <h3>{d.title}</h3>
                <p>{d.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tint" id="how" aria-labelledby="how-title">
        <div className="wrap">
          <p className="kicker">How it works</p>
          <h2 id="how-title" className="title title--wide">
            From first call to a cleared inbox in three steps
          </h2>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.step}>
                <span className="steps__num">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="tools">
            <p className="kicker">Works inside</p>
            <ul>
              {TOOLS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="wrap split">
          <div className="split__aside">
            <p className="kicker">FAQ</p>
            <h2 id="faq-title" className="title">
              Questions founders ask
            </h2>
            <p className="muted">Straight answers before your 15-minute call.</p>
          </div>
          <div className="faq">
            {FAQ.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="wrap contact__grid">
          <div>
            <p className="kicker">Free 3-day trial</p>
            <h2 id="contact-title" className="display display--md">
              {CONTACT.headline}
            </h2>
            <p className="contact__sub">{CONTACT.sub}</p>
            <a className="link" href={BOOK_CALL_HREF}>
              Book a 15-min call with {COMPANY.founder}
            </a>
            <p className="contact__founder">
              <strong>{COMPANY.founder}</strong>
              Former Team Leader &amp; Transition Coach at JPMorgan Chase and Billing Dispute Specialist at
              Citi.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
