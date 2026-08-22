import Link from "next/link";
import Chart from "./Chart";
import { HERO, HERO_CHART, AVAILABILITY } from "@/lib/content";

/* Hero chart geometry mirrors the real 90-day Shopify engagement: sales
   compounding to +284% by day 90 (matches /results dashboard screenshot) */
const HERO_POINTS = [8, 16, 34, 58, 82, 100];

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">{HERO.eyebrow}</p>
          <h1>{HERO.h1}</h1>
          <p className="hero__lead">{HERO.lead}</p>
          <div className="hero__actions">
            <Link href={HERO.primaryCta.href} className="btn btn--primary btn--lg">
              {HERO.primaryCta.label}
            </Link>
            <Link href={HERO.secondaryCta.href} className="btn btn--secondary btn--lg">
              {HERO.secondaryCta.label}
            </Link>
          </div>
          <p className="hero__note micro-note">{AVAILABILITY}</p>
        </div>
      </section>

      <div className="hero-chart-band" data-reveal>
        <div className="hero-chart-wrap">
          <Chart
            points={HERO_POINTS}
            yLabels={["£14k/wk", "£7k/wk", "£0"]}
            xLabels={["Day 0", "Day 18", "Day 36", "Day 54", "Day 72", "Day 90"]}
            aria={HERO_CHART.aria}
          />
          <div className="hero-chart-caption micro-note">
            <span>{HERO_CHART.caption}</span>
            <span>{HERO_CHART.range}</span>
          </div>
        </div>
      </div>
    </>
  );
}
