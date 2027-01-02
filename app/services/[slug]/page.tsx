import type { Metadata } from "next";
import { notFound } from "next/navigation";
import KeepHyphens from "@/components/KeepHyphens";
import { pageMeta } from "@/lib/seo";
import { SERVICE_PAGES, servicePath } from "@/lib/services";
import { COMPANY, CONTACT_HREF, SEO, SERVICES, STEPS } from "@/lib/site";

/* One page per service, so each can rank for its own search phrase
   instead of every service sharing the home page. */

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((p) => ({ slug: p.slug }));
}

function find(slug: string) {
  const page = SERVICE_PAGES.find((p) => p.slug === slug);
  const service = page && (page.own ?? SERVICES.find((s) => s.id === page.id));
  return page && service ? { page, service } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = find(slug);
  if (!found) return {};
  const { page } = found;
  return pageMeta({ title: page.title, description: page.description, path: servicePath(page.slug) });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const found = find(slug);
  if (!found) notFound();
  const { page, service } = found;
  const url = `${SEO.url}${servicePath(page.slug)}`;
  const others = SERVICE_PAGES.filter((p) => p.slug !== page.slug);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.name,
      serviceType: page.phrase,
      description: page.description,
      url,
      provider: { "@id": `${SEO.url}/#business` },
      areaServed: ["US", "GB", "CA", "AU", "NZ", "IE"],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: COMPANY.name, item: `${SEO.url}/` },
        { "@type": "ListItem", position: 2, name: service.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="section legal-page service-page" aria-labelledby="service-title">
        <div className="panel split">
          <div className="split__aside">
            <p className="label">
              <a className="link" href="/#services">
                Services
              </a>{" "}
              / {service.name}
            </p>
            <h1 id="service-title" className="title">
              {page.h1}
            </h1>
            <p className="muted">{service.pitch}</p>
            <a className="hero__cta service-page__cta" href={CONTACT_HREF}>
              <span aria-hidden="true">+</span> Send us a message
            </a>
            <a className="link" href="/pricing">
              See pricing
            </a>
          </div>

          <div className="legal">
            {page.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}

            <h2>What&apos;s included</h2>
            <p>{service.detail}</p>
            <ul>
              {service.includes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>

            <h2>How it works</h2>
            <ol className="service-page__steps">
              {STEPS.map((s) => (
                <li key={s.step}>
                  <strong>{s.title}.</strong> <KeepHyphens text={s.body} />
                </li>
              ))}
            </ol>

            <h2>Questions</h2>
            <div className="faq">
              {page.faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>

            <h2>Other services</h2>
            <ul>
              {others.map((o) => {
                const s = o.own ?? SERVICES.find((x) => x.id === o.id);
                return s ? (
                  <li key={o.slug}>
                    <a href={servicePath(o.slug)}>{s.name}</a>. {s.pitch}
                  </li>
                ) : null;
              })}
            </ul>

            <p>
              See <a href="/pricing">pricing</a>, or <a href={CONTACT_HREF}>tell us about your business</a> and
              we&apos;ll reply within 2 business hours.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
