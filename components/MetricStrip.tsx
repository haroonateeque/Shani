"use client";

import { useEffect, useRef } from "react";
import { METRICS } from "@/lib/content";

/* Counts up once, on first visibility only (handoff §5 motion budget) */
export default function MetricStrip() {
  const stripRef = useRef<HTMLDivElement>(null);

  const renderFinal = (el: HTMLElement) => {
    el.textContent = `${el.dataset.prefix ?? ""}${el.dataset.value}${el.dataset.suffix ?? ""}`;
  };

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const nodes = Array.from(strip.querySelectorAll<HTMLElement>("[data-value]"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach(renderFinal);
      return;
    }

    let played = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || played) continue;
          played = true;
          io.disconnect();
          for (const node of nodes) {
            const target = Number(node.dataset.value ?? "0");
            const start = performance.now();
            const duration = 900;
            const tick = (t: number) => {
              const k = Math.min(1, (t - start) / duration);
              const eased = 1 - Math.pow(1 - k, 3);
              node.textContent = `${node.dataset.prefix ?? ""}${Math.round(target * eased)}${node.dataset.suffix ?? ""}`;
              if (k < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        }
      },
      { threshold: 0.4 }
    );
    io.observe(strip);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-label="Results summary" data-reveal>
      <div className="container">
        <div className="metric-strip" ref={stripRef}>
          {METRICS.map((m) => (
            <div className="metric" key={m.label}>
              <span
                className="metric__value"
                data-prefix={m.prefix}
                data-suffix={m.suffix}
                data-value={m.value}
              >
                {m.prefix}
                {m.value}
                {m.suffix}
              </span>
              <span className="metric__label">{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
