import ContactForm from "@/components/ContactForm";
import HeroTitle from "@/components/HeroTitle";
import KoiPond from "@/components/KoiPond";
import Parallax from "@/components/Parallax";
import CoverageClock from "@/components/CoverageClock";
import Explore from "@/components/Explore";
import PlanSwitch from "@/components/PlanSwitch";
import PricePicker from "@/components/PricePicker";
import {
  BOOK_CALL_HREF,
  CHANNELS,
  COMPANY,
  CONTACT,
  DAY,
  FAQ,
  MARKETS,
  SEO,
  STEPS,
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
    areaServed: ["US", "GB", "CA", "AU", "NZ", "IE"],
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

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <Parallax />
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero__pond" data-parallax="-0.3">
          <KoiPond variant="hero" dimSelector="#hero-title" />
        </div>
        <div className="wrap hero__grid">
          <p className="kicker hero__kicker">Customer support for e-commerce brands</p>
          <HeroTitle />
          <div className="hero__side">
            <p className="lede">AI agents for the 3 AM questions. A real team for everything else.</p>
            <div className="actions">
              <a className="button" href="#services">
                Explore services
              </a>
              <a className="link" href="#contact">
                Start a free 3-day trial
              </a>
            </div>
          </div>
          <div className="hero__desk">
            <CoverageClock />
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Channels and tools we work in">
        <div className="marquee__track">
          {[0, 1].map((n) => (
            <ul key={n} aria-hidden={n === 1}>
              {CHANNELS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="section" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <p className="kicker">Services</p>
          <h2 id="services-title" className="title title--wide reveal">
            What&apos;s taking up your day?
          </h2>
          <Explore />
        </div>
      </section>

      <section className="plans-section" id="plans" aria-labelledby="plans-title">
        <div className="wrap">
          <p className="kicker">Plans</p>
          <h2 id="plans-title" className="title title--wide reveal">
            People, AI, or both?
          </h2>
          <p className="plans-section__sub reveal">Same message, three ways to answer it. Tap to compare.</p>
          <PlanSwitch />
        </div>
      </section>

      <section className="section pricing" id="pricing" aria-labelledby="pricing-title">
        <div className="wrap pricing__grid">
          <div className="pricing__copy">
            <p className="kicker">Pricing</p>
            <h2 id="pricing-title" className="title reveal">
              One flat monthly price. No surprises.
            </h2>
            <p className="muted">
              Choose who answers, slide to your ticket volume, and see roughly what it costs. Every plan starts
              with three free days on your real inbox.
            </p>
            <ul className="pricing__points">
              <li>No setup fee</li>
              <li>No lock-in contract</li>
              <li>Change plans anytime</li>
            </ul>
          </div>
          <PricePicker />
        </div>
      </section>

      <section className="section" id="day" aria-labelledby="day-title">
        <div className="wrap split">
          <div className="split__aside">
            <p className="kicker">Coverage</p>
            <h2 id="day-title" className="title">
              A day on your inbox
            </h2>
            <p className="muted">We follow the sun, so your customers don&apos;t wait for it.</p>
            <ul className="markets">
              {MARKETS.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
          <ol className="day">
            {DAY.map((d) => (
              <li key={d.time + d.city} className="reveal">
                <span className="day__time">{d.time}</span>
                <span className="day__city">{d.city}</span>
                <p>{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tint" id="about" aria-labelledby="about-title">
        <div className="wrap founder">
          <p className="kicker">Who&apos;s behind it</p>
          <h2 id="about-title" className="display display--md reveal">
            Run by someone who handled disputes at <em>Citi</em>.
          </h2>
          <details className="founder__more">
            <summary>Read the story</summary>
            <p>
              {COMPANY.founder} was a Team Leader and Transition Coach at JPMorgan Chase and a Billing Dispute
              Specialist at Citi, with 6+ years of Tier-1 US and UK operations across banking, telecom (Three UK)
              and US Healthcare IT. Arcaven brings that Fortune 500 discipline to growing e-commerce brands, minus
              the call-centre feel.
            </p>
          </details>
          <p className="trust">
            <span className="kicker">Operations leadership at</span>
            {TRUST.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </p>
        </div>
      </section>

      <section className="section" id="how" aria-labelledby="how-title">
        <div className="wrap">
          <p className="kicker">How it works</p>
          <h2 id="how-title" className="title title--wide reveal">
            Three steps. The second one&apos;s free.
          </h2>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.step} className="reveal">
                <span className="steps__num">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--rule" id="faq" aria-labelledby="faq-title">
        <div className="wrap split">
          <div className="split__aside">
            <p className="kicker">FAQ</p>
            <h2 id="faq-title" className="title">
              Fair questions
            </h2>
            <a className="link" href={BOOK_CALL_HREF}>
              Ask Alim on a 15-min call
            </a>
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
              Try us on your <em>real</em> inbox. Three days, on us.
            </h2>
            <p className="contact__sub">{CONTACT.sub}</p>
            <a className="link" href={BOOK_CALL_HREF}>
              Or book a 15-min call with {COMPANY.founder}
            </a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
