import CookieSettings from "@/components/CookieSettings";
import KoiReward from "@/components/KoiReward";
import { COMPANY, CONTACT_HREF, LEGAL, NAV, SCRIPTURE, SOCIAL } from "@/lib/site";

/* Links over a clear window onto the koi pond, with the wordmark set large. */
export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="panel footer__grid">
        <div>
          <p className="footer__line">AI agents and a real team, answering your customers wherever they are.</p>
          <div className="footer__verses">
            {SCRIPTURE.map((v) => (
              <figure key={v.ref}>
                <blockquote>&ldquo;{v.text}&rdquo;</blockquote>
                <figcaption>{v.ref}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div>
          <p className="label">Contact</p>
          <ul>
            <li>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.desk}</a>
            </li>
            <li>
              <a href={CONTACT_HREF}>Send us a message</a>
            </li>
            {SOCIAL.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="me noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label">Explore</p>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label">Legal</p>
          <ul>
            {LEGAL.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
            <li>
              <CookieSettings />
            </li>
          </ul>
        </div>
      </div>
      <KoiReward>
        <p className="footer__mark" aria-hidden="true">
          Arcaven Solutions<span>.</span>
        </p>
      </KoiReward>
      <div className="wrap footer__bottom">
        <p>© {new Date().getFullYear()} {COMPANY.name}</p>
        <p>
          Koi pond: <a href="https://github.com/pursurer/ascii-koi" target="_blank" rel="noopener noreferrer">ASCII Koi</a> by
          pursurer, MIT licence. Line figure:{" "}
          <a href="https://github.com/lucasmarkes/hairline" target="_blank" rel="noopener noreferrer">Hairline</a> by
          Lucas Marques, MIT licence. Glass button:{" "}
          <a href="https://github.com/naughtyduk/liquidGL" target="_blank" rel="noopener noreferrer">liquidGL</a> by
          NaughtyDuk, MIT licence. Icons:{" "}
          <a href="https://github.com/kubai087/kubai-icons" target="_blank" rel="noopener noreferrer">Kubai Icons</a>,
          MIT licence
        </p>
      </div>
    </footer>
  );
}
