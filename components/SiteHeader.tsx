import { COMPANY, CONTACT_HREF, HEADER_NAV } from "@/lib/site";
import SiteMenu from "@/components/SiteMenu";
import HeaderScroll from "@/components/HeaderScroll";

/* A minimal top bar with no fill: the wordmark, two plain links on wide
   screens, one call to action and the menu. */
export default function SiteHeader() {
  return (
    <header className="header">
      <HeaderScroll />
      <div className="wrap header__inner">
        <a className="wordmark" href="/#top" aria-label={`${COMPANY.name}, back to top`}>
          Arcaven Solutions<span className="wordmark__dot">.</span>
        </a>
        <nav className="header__nav" aria-label="Main">
          {HEADER_NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="header__cta" href={CONTACT_HREF}>
          Send a message
        </a>
        <SiteMenu />
      </div>
    </header>
  );
}
