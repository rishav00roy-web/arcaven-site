import { SERVICE_PAGES, servicePath } from "@/lib/services";
import { SERVICES } from "@/lib/site";

/* A plain 404 that points people to the pages that exist. Next marks it
   noindex; the layout no longer adds a canonical or index tag to it. */
export default function NotFound() {
  return (
    <section className="section legal-page" aria-labelledby="nf-title">
      <div className="panel split">
        <div className="split__aside">
          <h1 id="nf-title" className="title">
            This page doesn&apos;t exist.
          </h1>
          <a className="link" href="/">
            Back to the home page
          </a>
        </div>
        <div className="legal">
          <p>It may have moved. These are the pages we have:</p>
          <ul>
            {SERVICE_PAGES.map((p) => {
              const s = p.own ?? SERVICES.find((x) => x.id === p.id);
              return s ? (
                <li key={p.slug}>
                  <a href={servicePath(p.slug)}>{s.name}</a>
                </li>
              ) : null;
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
