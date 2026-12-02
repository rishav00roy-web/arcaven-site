import { BOOK_CALL_HREF, COMPANY } from "@/lib/site";
import SiteMenu from "@/components/SiteMenu";

/* A minimal top bar: the wordmark, one call to action and the menu. */
export default function SiteHeader() {
  return (
    <header className="header">
      <div className="wrap header__inner">
        <a className="wordmark" href="#top" aria-label={`${COMPANY.name}, back to top`}>
          Arcaven Solutions<span className="wordmark__dot">.</span>
        </a>
        <a className="header__cta" href={BOOK_CALL_HREF}>
          Book a call
        </a>
        <SiteMenu />
      </div>
    </header>
  );
}
