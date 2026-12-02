import { BOOK_CALL_HREF, COMPANY, NAV } from "@/lib/site";

/* Wordmark set in type, a short row of anchors, and one call to action. */
export default function SiteHeader() {
  return (
    <header className="header">
      <div className="wrap header__inner">
        <a className="wordmark" href="#top" aria-label={`${COMPANY.name}, back to top`}>
          Arcaven Solutions<span className="wordmark__dot">.</span>
        </a>
        <nav className="header__nav" aria-label="Primary">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header__cta" href={BOOK_CALL_HREF}>
          Book a call
        </a>
      </div>
    </header>
  );
}
