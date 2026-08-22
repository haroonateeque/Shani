import Link from "next/link";
import { SERVICES, SERVICES_SECTION } from "@/lib/content";

export default function ServicesSection() {
  return (
    <section className="section band--alt" id="services" aria-labelledby="services-title">
      <div className="container" data-reveal>
        <div className="section-head">
          <p className="eyebrow">{SERVICES_SECTION.eyebrow}</p>
          <h2 className="h2" id="services-title">{SERVICES_SECTION.h2}</h2>
          <p className="lead">{SERVICES_SECTION.lead}</p>
        </div>

        {SERVICES.map((s) => (
          <article className="service-row" key={s.index}>
            <span className="service-row__index" aria-hidden="true">{s.index}</span>
            <h3>{s.title}</h3>
            <div>
              <p>{s.body}</p>
              <Link href={s.linkHref} className="btn btn--ghost">
                {s.linkLabel} <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
