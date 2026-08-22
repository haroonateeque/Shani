import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="section" style={{ minHeight: "70vh", display: "grid", alignItems: "center" }}>
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="h1" style={{ maxWidth: "18ch" }}>This page never made it out of the sitemap.</h1>
        <p className="lead" style={{ marginTop: "var(--s-4)", maxWidth: "52ch" }}>
          The link is broken — the case studies and the audit tool are not.
        </p>
        <div className="hero__actions">
          <Link href="/" className="btn btn--primary">Back to home</Link>
          <Link href="/#work" className="btn btn--secondary">See the case studies</Link>
        </div>
      </div>
    </main>
  );
}
