import Image from "next/image";
import { EVIDENCE_SECTION, EVIDENCE_SHOTS } from "../lib/content";

export default function EvidenceGallery() {
  return (
    <section id="evidence" className="section" aria-labelledby="evidence-heading">
      <div className="container" data-reveal>
        <p className="eyebrow">{EVIDENCE_SECTION.eyebrow}</p>
        <h2 id="evidence-heading" className="h2">
          {EVIDENCE_SECTION.h2}
        </h2>
        <p className="lead" style={{ maxWidth: "56ch" }}>
          {EVIDENCE_SECTION.lead}
        </p>

        <div className="evidence-grid">
          {EVIDENCE_SHOTS.map((shot) => (
            <figure
              key={shot.src}
              className={`evidence-card${shot.span === "wide" ? " evidence-card--wide" : ""}`}
            >
              <div className="evidence-frame">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1600}
                  height={900}
                  sizes="(max-width: 720px) 100vw, (max-width: 1080px) 90vw, 1200px"
                  className="evidence-img"
                />
              </div>
              <figcaption className="evidence-caption">
                <span className="micro-note evidence-source">{shot.source}</span>
                <span>{shot.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="micro-note evidence-note">
          Happy to screen-share any of these accounts live on the call — numbers in context, nothing staged.
        </p>
      </div>
    </section>
  );
}
