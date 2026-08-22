"use client";

import { useEffect, useRef, useState } from "react";
import { BOOKING, IDENTITY } from "@/lib/content";

export default function BookCta() {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState("");
  const calUrl = IDENTITY.calEmbedUrl;

  /* Cal.com embed loads only when scrolled near (handoff §6 homepage) */
  useEffect(() => {
    if (!calUrl) return;
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setSrc(calUrl);
            io.disconnect();
          }
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [calUrl]);

  return (
    <section className="section" id="book" aria-labelledby="book-title">
      <div className="container book__inner">
        <div>
          <p className="eyebrow">{BOOKING.eyebrow}</p>
          <h2 className="h2" id="book-title">{BOOKING.h2}</h2>
          <p className="lead" style={{ marginTop: "var(--s-4)" }}>{BOOKING.lead}</p>
          <p className="micro-note" style={{ marginTop: "var(--s-4)" }}>
            {BOOKING.fallbackLine}{" "}
            <a href={IDENTITY.emailHref} className="link">{IDENTITY.email}</a>
            {" · "}
            <a href={IDENTITY.phoneHref} className="link">{IDENTITY.phoneDisplay}</a>
          </p>
        </div>

        {calUrl ? (
          <iframe
            ref={frameRef}
            src={src || undefined}
            title="Book a strategy call — scheduling"
            loading="lazy"
            className="cal-frame"
            style={{ border: "1px solid var(--rule)" }}
          />
        ) : (
          /* TODO: set IDENTITY.calEmbedUrl in lib/content.ts to mount the scheduler */
          <div className="cal-frame cal-placeholder">
            <div>
              <p className="micro-note" style={{ marginBottom: "var(--s-4)" }}>
                Scheduling embed mounts here · currently booking October 2026
              </p>
              <a href={IDENTITY.bookingHref} className="btn btn--primary btn--lg">
                Book a strategy call
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
