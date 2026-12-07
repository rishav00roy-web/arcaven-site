import { LEGAL } from "@/lib/site";

/* One glass panel for a legal page: the title and the sibling pages on the
   left, the text on the right, like the FAQ section on the home page. */
export default function LegalPage({
  title,
  path,
  updated,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section legal-page" aria-labelledby="legal-title">
      <div className="panel split">
        <div className="split__aside">
          <h1 id="legal-title" className="title">
            {title}
          </h1>
          <p className="label">Last updated {updated}</p>
          <nav aria-label="Legal">
            <ul className="legal-nav">
              {LEGAL.filter((l) => l.href !== path).map((l) => (
                <li key={l.href}>
                  <a className="link" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="legal">{children}</div>
      </div>
    </section>
  );
}
