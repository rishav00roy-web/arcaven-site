import PricePicker from "@/components/PricePicker";
import { pageMeta } from "@/lib/seo";
import { CONTACT_HREF, PLANS } from "@/lib/site";

/* A page of its own for "how much does outsourced customer support cost"
   searches. Same panels and price picker as the home page's pricing section. */
export const metadata = pageMeta({
  title: "Customer Support Outsourcing Pricing, From $249 a Month | Arcaven Solutions",
  description:
    "What outsourced customer support costs at Arcaven Solutions: AI agents from $249 a month, a one-time AI setup from $199, flat monthly plans and no lock-in.",
  path: "/pricing",
});

export default function Pricing() {
  return (
    <>
      <section className="section pricing legal-page" aria-labelledby="pricing-title">
        <div className="panel pricing__grid">
          <div className="pricing__copy">
            <h1 id="pricing-title" className="title">
              Customer support pricing. One flat monthly price.
            </h1>
            <p className="muted">
              Choose who answers, slide to your ticket volume, and see roughly what it costs. Your exact quote comes
              after we hear about your business.
            </p>
            <ul className="pricing__points">
              <li>AI setup from $199, one time</li>
              <li>No lock-in, 30 days&apos; notice</li>
              <li>Change plans anytime</li>
            </ul>
          </div>
          <PricePicker />
        </div>
      </section>

      <section className="section" aria-labelledby="plans-title">
        <div className="panel split">
          <div className="split__aside">
            <h2 id="plans-title" className="title">
              What each plan includes
            </h2>
            <a className="link" href={CONTACT_HREF}>
              Get my exact quote
            </a>
          </div>
          <div className="legal">
            {PLANS.map((p) => (
              <div key={p.id}>
                <h3>{p.name}</h3>
                <p>
                  {p.line} {p.bestFor}
                </p>
                <p>
                  <a href={p.more.href}>{p.more.label}</a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
