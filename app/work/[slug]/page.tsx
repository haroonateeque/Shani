import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Chart from "@/components/Chart";
import Delta from "@/components/Delta";
import { CASES, EvidenceChart, EvidenceTable, SITE_URL } from "@/lib/content";

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = CASES.find((c) => c.slug === slug);
  if (!study) return {};
  return {
    title: `${study.title} — ${study.meta}`,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: `${study.title} — ${study.meta}`,
      description: study.summary,
      url: `${SITE_URL}/work/${study.slug}`,
    },
  };
}

function EvidenceBlock({ item }: { item: EvidenceChart | EvidenceTable }) {
  if (item.type === "chart") {
    return (
      <figure className="figure">
        <div className="frame">
          <Chart
            points={item.points}
            aria={item.aria}
            xLabels={item.xLabels ?? ["M0", "M1", "M2", "M3", "M4", "M5"]}
            yLabels={item.yLabels}
          />
        </div>
        <figcaption>{item.caption}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="figure">
      <div className="frame table-wrap">
        <table className="table">
          <thead>
            <tr>
              {item.columns.map((col, i) => (
                <th key={col} scope="col" className={i > 0 ? "num" : undefined}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {item.rows.map((row) => (
              <tr key={row[0]}>
                <td>{row[0]}</td>
                <td className="num">{row[1]}</td>
                <td className="num" style={{ color: "var(--ink-200)" }}>{row[2]}</td>
                <td className="num num--up">{row[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = CASES.find((c) => c.slug === slug);
  if (!study) notFound();

  return (
    <main id="main">
      <section className="cs-hero">
        <div className="container">
          <p className="breadcrumb">
            <Link href="/">Home</Link> / <Link href="/#work">Work</Link> / {study.meta}
          </p>
          <h1 className="h1" style={{ maxWidth: "22ch" }}>{study.title}</h1>
          <Delta before={study.deltaBefore} after={study.deltaAfter} size="delta--lg" />
        </div>
      </section>

      <section className="section" aria-label={`${study.title} — case study`}>
        <div className="container cs-layout">
          <aside className="cs-rail" aria-label="Results at a glance">
            <div className="metric-strip">
              {study.railMetrics.map((m) => (
                <div className="metric" key={m.value}>
                  <span className="metric__value">{m.value}</span>
                  <span className="metric__label">{m.label}</span>
                </div>
              ))}
            </div>
            <Link href="/#book" className="btn btn--primary">
              Book a strategy call
            </Link>
          </aside>

          <article className="cs-prose">
            {study.context.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}

            <h2>The diagnosis</h2>
            {study.diagnosis.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}

            <h2>What I did</h2>
            {study.phases.map((phase) => (
              <div className="phase" key={phase.tag}>
                <p className="phase__tag">{phase.tag}</p>
                <h3>{phase.title}</h3>
                <p>{phase.body}</p>
              </div>
            ))}

            <h2>Evidence</h2>
            {study.evidence.map((item) => (
              <EvidenceBlock key={item.caption} item={item} />
            ))}

            <h2>Timeline</h2>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Period</th>
                    <th scope="col">Shipped</th>
                  </tr>
                </thead>
                <tbody>
                  {study.timeline.map((t) => (
                    <tr key={t.period}>
                      <td className="kw">{t.period}</td>
                      <td>{t.event}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {study.quote && (
              <blockquote className="quote cs-quote">
                <p className="quote__text">{study.quote.text}</p>
                <footer className="quote__who">
                  <span className="quote__avatar" aria-hidden="true">
                    {study.quote.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <div className="quote__name">
                      {study.quote.name}{" "}
                      <a
                        href={study.quote.linkHref}
                        className="link"
                        style={{ fontWeight: 400, fontSize: "var(--t-micro)" }}
                      >
                        LinkedIn ↗
                      </a>
                    </div>
                    <div className="quote__role">{study.quote.role}</div>
                  </div>
                </footer>
              </blockquote>
            )}

            <div className="cs-cta-band" style={{ padding: "var(--s-8)", borderRadius: "var(--r-lg)", marginTop: "var(--s-12)" }}>
              <h3 style={{ fontSize: "var(--t-h3)", marginBottom: "var(--s-3)" }}>
                Want this run on your store?
              </h3>
              <p style={{ color: "var(--ink-400)", maxWidth: "52ch" }}>
                The playbook above came from {study.relatedService.label.toLowerCase()}. Bring your
                numbers to a thirty-minute call and leave with three fixes either way.
              </p>
              <Link href="/#book" className="btn btn--primary" style={{ marginTop: "var(--s-4)" }}>
                Book a strategy call
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
