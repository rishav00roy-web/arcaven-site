import ContactForm from "@/components/ContactForm";
import HeroSlides from "@/components/HeroSlides";
import HeroTitle from "@/components/HeroTitle";
import CoverageClock from "@/components/CoverageClock";
import DayFigure from "@/components/DayFigure";
import Explore from "@/components/Explore";
import PlanSwitch from "@/components/PlanSwitch";
import KeepHyphens from "@/components/KeepHyphens";
import PricePicker from "@/components/PricePicker";
import { pageMeta } from "@/lib/seo";
import {
  CONTACT_HREF,
  COMPANY,
  CONTACT,
  DAY,
  FAQ,
  MARKETS,
  SEO,
  SOCIAL,
  STEPS,
  TRUST,
} from "@/lib/site";

export const metadata = pageMeta({ title: SEO.title, description: SEO.description, path: "/" });

const schema = [
  /* Lets Google show "Arcaven Solutions" as the site name instead of the bare domain. */
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SEO.url}/#website`,
    name: COMPANY.name,
    alternateName: ["Arcaven", "arcaven.solutions"],
    url: SEO.url,
    publisher: { "@id": `${SEO.url}/#business` },
  },
  /* Organization tells Google who runs the site, with its own logo and
     profiles, so it isn't mixed up with similarly named stores. */
  {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SEO.url}/#business`,
    name: COMPANY.name,
    alternateName: "Arcaven",
    url: `${SEO.url}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${SEO.url}/#logo`,
      url: `${SEO.url}/logo.png`,
      width: 512,
      height: 512,
      caption: COMPANY.name,
    },
    image: { "@id": `${SEO.url}/#logo` },
    description: SEO.description,
    email: COMPANY.desk,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: COMPANY.desk,
      availableLanguage: "English",
    },
    areaServed: ["US", "GB", "CA", "AU", "NZ", "IE"],
    knowsAbout: ["Outsourced customer support", "Customer service outsourcing", "AI support agents", "E-commerce customer service", "Shopify customer support"],
    sameAs: SOCIAL.map((s) => s.href),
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="hero" id="top" aria-labelledby="hero-title">
        {/* No panel here: the koi pond is the hero's picture, the type sits on the water. */}
        <div className="wrap">
          <div className="hero__text">
            <HeroTitle />
            <HeroSlides />
          </div>
        </div>
      </section>

      {/* Who runs it comes first: the proof a new visitor looks for. */}
      <section className="section" id="about" aria-labelledby="about-title">
        <div className="panel about">
          <h2 id="about-title" className="display display--md reveal">
            Run by people who handled disputes at Citi.
          </h2>
          <details className="about__more">
            <summary>Read the story</summary>
            <p>
              Our operations leadership comes from team leadership at JPMorgan
              Chase and billing disputes at Citi, with years of Tier-1 US and UK
              operations across banking, telecom (Three UK) and US Healthcare
              IT. Arcaven Solutions brings that discipline to growing
              businesses, minus the call-centre feel.
            </p>
          </details>
          <p className="trust">
            <span className="label">Operations leadership at</span>
            {TRUST.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </p>
        </div>
      </section>

      <section
        className="section"
        id="services"
        aria-labelledby="services-title"
      >
        <div className="panel">
          <h2 id="services-title" className="title title--wide reveal">
            What&apos;s taking up your day?
          </h2>
          <Explore />
        </div>
      </section>

      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="panel">
          <h2 id="plans-title" className="title title--wide reveal">
            People, AI, or both?
          </h2>
          <p className="sub reveal">
            Same message, three ways to answer it. Tap to compare.
          </p>
          <PlanSwitch />
        </div>
      </section>

      <section
        className="section pricing"
        id="pricing"
        aria-labelledby="pricing-title"
      >
        <div className="panel pricing__grid">
          <div className="pricing__copy">
            <h2 id="pricing-title" className="title reveal">
              One flat monthly price. No surprises.
            </h2>
            <p className="muted">
              Choose who answers, slide to your ticket volume, and see roughly
              what it costs. Your exact quote comes after we hear about your
              business.
            </p>
            <ul className="pricing__points">
              <li>AI setup from $199, one time</li>
              <li>No lock-in, 30 days&apos; notice</li>
              <li>Change plans anytime</li>
            </ul>
            <a className="link" href="/pricing">
              More about pricing
            </a>
          </div>
          <PricePicker />
        </div>
      </section>

      <section className="section" id="day" aria-labelledby="day-title">
        <div className="panel">
          <div className="day__clock">
            <CoverageClock />
          </div>
          <div className="split">
            <div className="split__aside">
              <h2 id="day-title" className="title">
                A day on your inbox
              </h2>
              <p className="muted">
                We follow the sun, so your customers don&apos;t wait for it.
              </p>
              <p className="markets">
                Customers in {MARKETS.slice(0, -1).join(", ")} and{" "}
                {MARKETS.at(-1)}.
              </p>
              <a className="link" href="/services/24-7-customer-support">
                More about 24/7 customer support
              </a>
              <DayFigure />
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
        </div>
      </section>

      <section className="section" id="how" aria-labelledby="how-title">
        <div className="panel">
          <h2 id="how-title" className="title title--wide reveal">
            Three steps to a quieter inbox.
          </h2>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.step}>
                <span className="steps__num">{s.step}</span>
                <h3>{s.title}</h3>
                <p>
                  <KeepHyphens text={s.body} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="panel split">
          <div className="split__aside">
            <h2 id="faq-title" className="title">
              Fair questions
            </h2>
            <a className="link" href={CONTACT_HREF}>
              Ask us anything else
            </a>
          </div>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section contact"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="panel contact__grid">
          <div>
            <h2 id="contact-title" className="display display--md">
              {CONTACT.headline}
            </h2>
            <p className="contact__sub">{CONTACT.sub}</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
