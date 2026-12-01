import { BOOK_CALL_HREF, COMPANY, NAV } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <p className="footer__line">
            Customer experience, back-office and chargeback operations for US and UK e-commerce brands.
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
        <p className="footer__mark" aria-hidden="true">
          Arcaven<span>.</span>
        </p>
        <p className="footer__legal">© 2026 {COMPANY.name}</p>
      </div>
    </footer>
  );
}
