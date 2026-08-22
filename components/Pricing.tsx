import Link from "next/link";
import { PRICING_ROWS, PRICING_SECTION, TIERS } from "@/lib/content";

function Cell({ items }: { items: string[] }) {
  if (items.length === 1) return <>{items[0]}</>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function Pricing() {
  return (
    <section className="section" id="pricing" aria-labelledby="pricing-title">
      <div className="container" data-reveal>
        <div className="section-head">
          <p className="eyebrow">{PRICING_SECTION.eyebrow}</p>
          <h2 className="h2" id="pricing-title">{PRICING_SECTION.h2}</h2>
        </div>

        <div className="plans-wrap">
          <table className="plans">
            <thead>
              <tr>
                <th scope="col" aria-label="Plan details" />
                {TIERS.map((t) => (
                  <th
                    key={t.name}
                    scope="col"
                    className={t.featured ? "tier--featured" : undefined}
                  >
                    {t.featured && <span className="chip">Most booked</span>}
                    <span className="tier-name">{t.name}</span>
                    <span className="tier-price">{t.price}</span>
                    <span className="tier-sub">{t.sub}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PRICING_ROWS.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((cell, i) => (
                    <td key={i} className={TIERS[i].featured ? "tier--featured" : undefined}>
                      <Cell items={cell} />
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row" aria-hidden="true" />
                {TIERS.map((t) => (
                  <td key={t.name} className={t.featured ? "tier--featured" : undefined}>
                    <Link
                      href={t.cta.href}
                      className={`btn ${t.featured ? "btn--primary" : "btn--secondary"}`}
                    >
                      {t.cta.label}
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <p className="micro-note" style={{ marginTop: "var(--s-4)" }}>
          Prices exclude VAT where applicable. Audit fee credited against a retainer started within 30 days.
        </p>
      </div>
    </section>
  );
}
