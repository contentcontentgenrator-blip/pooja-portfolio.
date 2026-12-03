import Link from "next/link";

export default function NotFound() {
  return (
    <section className="detail">
      <div className="wrap" style={{ maxWidth: 640, minHeight: "50vh", display: "grid", alignContent: "center", gap: 20 }}>
        <h1 style={{ fontSize: "3rem" }}>This page doesn&apos;t exist</h1>
        <p style={{ color: "var(--muted)", margin: 0 }}>The link may be old or mistyped. Everything is on the home page.</p>
        <p style={{ margin: 0 }}>
          <Link className="btn btn-solid" href="/">Go to the portfolio</Link>
        </p>
      </div>
    </section>
  );
}
