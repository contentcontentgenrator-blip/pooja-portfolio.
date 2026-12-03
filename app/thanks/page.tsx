import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Message sent",
  robots: { index: false, follow: false },
};

export default function Thanks() {
  return (
    <section className="detail">
      <div className="wrap" style={{ maxWidth: 640, minHeight: "50vh", display: "grid", alignContent: "center", gap: 20 }}>
        <h1 style={{ fontSize: "3rem" }}>Message sent</h1>
        <p style={{ color: "var(--muted)", margin: 0 }}>Thanks for getting in touch. I&apos;ll reply to your email within a day.</p>
        <p style={{ margin: 0 }}>
          <Link className="btn btn-solid" href="/">Back to the portfolio</Link>
        </p>
      </div>
    </section>
  );
}
