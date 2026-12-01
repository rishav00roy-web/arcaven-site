import KoiPond from "@/components/KoiPond";
import { BOOK_CALL_HREF, COMPANY, NAV } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <p className="footer__line">
            AI agents and a real team, answering your customers wherever they are.
          </p>
          <div>
            <p className="kicker">Contact</p>
            <ul>
              <li>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </li>
              <li>
                <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={BOOK_CALL_HREF}>Book a 15-min call</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="kicker">On this page</p>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__reward">
        <p className="footer__mark" aria-hidden="true" data-parallax="0.2">
          Arcaven<span>.</span>
        </p>
        <KoiPond variant="footer" />
      </div>
      <div className="wrap footer__bottom">
        <p className="footer__legal">© 2026 {COMPANY.name}</p>
        <p className="footer__legal">
          Koi pond: <a href="https://github.com/pursurer/ascii-koi" target="_blank" rel="noopener noreferrer">ASCII Koi</a> by
          pursurer, MIT licence
        </p>
      </div>
    </footer>
  );
}
