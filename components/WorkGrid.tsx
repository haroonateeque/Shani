import Link from "next/link";
import Delta from "./Delta";
import { CASES } from "@/lib/content";

export default function WorkGrid() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container" data-reveal>
        <div className="section-head">
          <p className="eyebrow">Proof</p>
          <h2 className="h2" id="work-title">Three engagements, measured the same way.</h2>
        </div>

        <div className="card-grid">
          {CASES.map((c) => (
            <Link key={c.slug} href={`/work/${c.slug}`} className="card">
              <p className="card__meta">{c.meta}</p>
              <h3 className="card__title">{c.title}</h3>
              <p className="card__body">{c.summary}</p>
              <span className="card__spacer" />
              <span>
                <Delta before={c.deltaBefore} after={c.deltaAfter} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
