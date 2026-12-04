import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LEADS_COOKIE, loadLeads, passwordToken, sameSecret } from "@/lib/leads";
import { lock, unlock } from "./actions";

/* Internal page: not linked anywhere, kept out of search, and locked. */
export const metadata: Metadata = {
  title: "Leads | Arcaven Solutions",
  robots: { index: false, follow: false, nocache: true },
};

export default async function LeadsPage({ searchParams }: { searchParams: Promise<{ wrong?: string }> }) {
  const [{ wrong }, store] = await Promise.all([searchParams, cookies()]);
  const token = passwordToken();
  const cookie = store.get(LEADS_COOKIE)?.value;
  const open = Boolean(token && cookie && sameSecret(cookie, token));

  if (!open) {
    return (
      <div className="leads">
        <section className="panel leads__lock">
          <p className="label">Internal</p>
          <h1 className="title">Hot leads</h1>
          {token ? (
            <form action={unlock} className="form leads__form">
              <label className="field">
                Password
                <input type="password" name="password" autoComplete="current-password" required autoFocus />
              </label>
              {wrong ? <p className="leads__error" role="alert">That password didn&apos;t work.</p> : null}
              <button className="button" type="submit">Open</button>
            </form>
          ) : (
            <p className="sub">This page isn&apos;t set up yet.</p>
          )}
        </section>
      </div>
    );
  }

  const leads = loadLeads();

  return (
    <div className="leads">
      <section className="panel">
        <div className="leads__head">
          <div>
            <p className="label">Internal · not for sharing</p>
            <h1 className="title">Hot leads</h1>
            <p className="sub">
              Shopify brands with a live gap in their support cover, scored on fit and signal. Nothing here has been
              sent. Guessed emails are unverified.
            </p>
          </div>
          <form action={lock}>
            <button className="link leads__lockbtn" type="submit">Lock</button>
          </form>
        </div>

        {leads.length === 0 ? (
          <p className="sub">No leads yet.</p>
        ) : (
          <ol className="leads__list">
            {leads.map((l) => (
              <li key={l.brand} className="lead">
                <div className="lead__top">
                  <span className="lead__score" aria-label={`Score ${l.score} out of 10`}>
                    {l.score}
                    <small>/10</small>
                  </span>
                  <div>
                    <h2 className="lead__brand">
                      <a className="link" href={`https://${l.site}`} target="_blank" rel="noreferrer noopener">
                        {l.brand}
                      </a>
                    </h2>
                    <p className="muted">
                      {l.market} · found {l.found} · {l.status}
                    </p>
                  </div>
                </div>

                <dl className="lead__facts">
                  <div>
                    <dt>Why now</dt>
                    <dd>{l.whyNow}</dd>
                  </div>
                  <div>
                    <dt>Signal</dt>
                    <dd>
                      {l.signal}{" "}
                      <a className="link" href={l.source} target="_blank" rel="noreferrer noopener">
                        Source
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>Contact</dt>
                    <dd>
                      {l.contact}.{" "}
                      <a className="link" href={l.linkedin} target="_blank" rel="noreferrer noopener">
                        Find on LinkedIn
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd className="lead__mono">{l.email}</dd>
                  </div>
                </dl>

                <details className="lead__draft">
                  <summary>LinkedIn note</summary>
                  <p className="lead__text">{l.note}</p>
                </details>
                <details className="lead__draft">
                  <summary>Email draft</summary>
                  <p className="lead__text">{l.emailDraft}</p>
                </details>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
