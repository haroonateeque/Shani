import Link from "next/link";
import { FOOTER_COLS, IDENTITY, SOCIALS, TRUST_LINE } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-foot">
      <div className="container">
        <div className="site-foot__grid">
          {FOOTER_COLS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3>Contact</h3>
            <ul>
              <li><a href={IDENTITY.emailHref}>{IDENTITY.email}</a></li>
              <li><a href={IDENTITY.phoneHref}>{IDENTITY.phoneDisplay}</a></li>
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-foot__bottom">
          <span>© {year} {IDENTITY.name}</span>
          <span>{TRUST_LINE}</span>
        </div>
      </div>
    </footer>
  );
}
