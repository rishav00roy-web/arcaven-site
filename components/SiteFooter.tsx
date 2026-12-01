import { BOOK_CALL_HREF, COMPANY } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p>© 2026 {COMPANY.name}</p>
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
    </footer>
  );
}
