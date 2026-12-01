import KoiReward from "@/components/KoiReward";
import { BOOK_CALL_HREF, COMPANY, NAV } from "@/lib/site";

/* Links over a clear window onto the koi pond, with the wordmark set large. */
export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="panel footer__grid">
        <p className="footer__line">AI agents and a real team, answering your customers wherever they are.</p>
        <div>
          <p className="label">Contact</p>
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
          <p className="label">On this page</p>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <KoiReward>
        <p className="footer__mark" aria-hidden="true">
          Arcaven<span>.</span>
        </p>
      </KoiReward>
      <div className="wrap footer__bottom">
        <p>© 2026 {COMPANY.name}</p>
        <p>
          Koi pond: <a href="https://github.com/pursurer/ascii-koi" target="_blank" rel="noopener noreferrer">ASCII Koi</a> by
          pursurer, MIT licence. Line figure:{" "}
          <a href="https://github.com/lucasmarkes/hairline" target="_blank" rel="noopener noreferrer">Hairline</a> by
          Lucas Marques, MIT licence. Glass button:{" "}
          <a href="https://github.com/naughtyduk/liquidGL" target="_blank" rel="noopener noreferrer">liquidGL</a> by
          NaughtyDuk, MIT licence
        </p>
      </div>
    </footer>
  );
}
