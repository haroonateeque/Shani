"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { AUDIT, FINDINGS_POOL, Finding } from "@/lib/content";

type Stage = "idle" | "scanning" | "scored" | "sent";

/* Deterministic djb2 — same store always scores the same */
function hash(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h;
}

function normaliseHost(raw: string): string | null {
  const candidate = raw.trim().replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
  if (!/^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$/i.test(candidate)) return null;
  return candidate.toLowerCase();
}

const IMPACT_ORDER = { High: 0, Medium: 1, Low: 2 } as const;

export default function AuditTool() {
  const [stage, setStage] = useState<Stage>("idle");
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [lines, setLines] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [findings, setFindings] = useState<Finding[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const runScan = useCallback(() => {
    const host = normaliseHost(url);
    if (!host) {
      setError(AUDIT.invalidUrl);
      return;
    }
    setError(null);
    setLines([]);
    setFindings([]);
    setStage("scanning");

    const seed = hash(host);
    const pool = [...FINDINGS_POOL];
    // rotate the pool by seed so results vary between stores but stay stable per store
    for (let i = seed % pool.length; i > 0; i--) pool.push(pool.shift()!);
    const picked = pool.slice(0, 5).sort((a, b) => IMPACT_ORDER[a.impact] - IMPACT_ORDER[b.impact]);

    AUDIT.scanLines.forEach((line, i) => {
      timers.current.push(
        setTimeout(() => {
          setLines((prev) => [...prev, line]);
          if (i === AUDIT.scanLines.length - 1) {
            timers.current.push(
              setTimeout(() => {
                setScore(42 + (seed % 38));
                setFindings(picked);
                setStage("scored");
              }, 420)
            );
          }
        }, 260 * (i + 1))
      );
    });
  }, [url]);

  const onSubmitCapture = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: POST the URL + email to your endpoint (Formspree / API route).
    setStage("sent");
  };

  const busy = stage === "scanning";

  return (
    <section className="section" id="audit" aria-labelledby="audit-title">
      <div className="container">
        <p className="eyebrow">{AUDIT.eyebrow}</p>
        <h2 className="h2" id="audit-title" style={{ maxWidth: "18ch", marginBottom: "var(--s-6)" }}>
          {AUDIT.h2}
        </h2>

        <form
          className="urlbar"
          onSubmit={(e) => {
            e.preventDefault();
            runScan();
          }}
          noValidate
        >
          <input
            className={`input${error ? " input--error" : ""}`}
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="yourstore.com"
            aria-label="Store URL"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError(null);
            }}
            disabled={busy}
          />
          <button className="btn btn--primary" type="submit" disabled={busy}>
            {busy ? "Scoring…" : "Score my store"}
          </button>
        </form>
        {error ? (
          <p className="field__error" style={{ marginTop: "var(--s-2)" }}>{error}</p>
        ) : (
          <p className="field__hint" style={{ marginTop: "var(--s-2)" }}>{AUDIT.hint}</p>
        )}

        {stage === "scanning" && (
          <ul className="audit__scan" aria-live="polite">
            {lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        )}

        {stage === "scored" || stage === "sent" ? (
          <div className="audit-result" style={{ animation: "fade 220ms var(--ease) both" }}>
            <div className="audit-score">
              <span className="metric__value">
                {score}
                <span style={{ fontSize: ".45em", color: "var(--ink-400)", fontWeight: 500 }}>/100</span>
              </span>
              <div className="metric">
                <span className="metric__label">Instant score · {normaliseHost(url)}</span>
                <span className="micro-note">{AUDIT.disclaimer}</span>
              </div>
            </div>

            <div className="audit-findings table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>What&rsquo;s capping revenue</th>
                    <th>Where</th>
                    <th>Impact</th>
                  </tr>
                </thead>
                <tbody>
                  {findings.map((f) => (
                    <tr key={f.issue}>
                      <td>{f.issue}</td>
                      <td className="kw">{f.where}</td>
                      <td className="num" style={{ paddingRight: "var(--s-3)" }}>{f.impact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {stage === "scored" ? (
              <>
                <p style={{ marginTop: "var(--s-6)", maxWidth: "56ch" }}>
                  <strong style={{ color: "var(--ink-900)" }}>Want the fix for each line?</strong>{" "}
                  The full report ranks every failure by estimated monthly revenue lost.
                </p>
                <form className="audit-capture" onSubmit={onSubmitCapture}>
                  <div className="field">
                    <label className="field__label" htmlFor="audit-email">Work email</label>
                    <input id="audit-email" name="email" type="email" required className="input" placeholder="you@yourstore.com" />
                    <span className="field__hint">{AUDIT.captureHint}</span>
                  </div>
                  <button className="btn btn--primary" type="submit">Send the full report</button>
                </form>
              </>
            ) : (
              <div className="audit-success">
                <p style={{ maxWidth: "56ch" }}>
                  <strong style={{ color: "var(--ink-900)" }}>{AUDIT.successTitle}</strong>{" "}
                  {AUDIT.successBody}
                </p>
                <Link href="/#book" className="btn btn--secondary btn--lg">
                  {AUDIT.successCta}
                </Link>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
