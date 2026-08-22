import { ABOUT } from "@/lib/content";

export default function About() {
  return (
    <section className="section band--alt" id="about" aria-labelledby="about-title">
      <div className="container about-grid" data-reveal>
        <div>
          {/* TODO: swap this placeholder frame for the real intro video:
              <video src="/intro.mp4" controls preload="none" poster="/intro-poster.avif"
                     width="1280" height="720" style={{width:"100%",height:"auto",borderRadius:10}} />
              60–90s, to camera, walking through one case study. */}
          <div className="video-frame">
            <span className="video-frame__play" aria-hidden="true" />
          </div>
          <div className="video-meta micro-note">
            <span>{ABOUT.videoMeta.length} · to camera</span>
            <span>{ABOUT.videoMeta.subject}</span>
          </div>
        </div>

        <div>
          <p className="eyebrow">{ABOUT.eyebrow}</p>
          <h2 className="h2" id="about-title">{ABOUT.h2}</h2>
          {ABOUT.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} style={{ marginTop: "var(--s-4)", maxWidth: "56ch" }}>
              {p}
            </p>
          ))}

          <dl className="facts">
            {ABOUT.facts.map((f) => (
              <div key={f.term}>
                <dt>{f.term}</dt>
                <dd>{f.detail}</dd>
              </div>
            ))}
          </dl>

          <ul className="micro-note" style={{ margin: "var(--s-4) 0 0", paddingLeft: "1.1em" }}>
            {ABOUT.credentials.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
