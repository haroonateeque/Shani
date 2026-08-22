import { FAQS, FAQS_SECTION } from "@/lib/content";

export default function Faq() {
  return (
    <section className="section band--alt faq" id="faq" aria-labelledby="faq-title">
      <div className="container" data-reveal>
        <div className="section-head">
          <p className="eyebrow">{FAQS_SECTION.eyebrow}</p>
          <h2 className="h2" id="faq-title">{FAQS_SECTION.h2}</h2>
        </div>

        <div style={{ borderTop: "1px solid var(--rule)" }}>
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <div className="faq__a">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
