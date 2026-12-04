import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/profile";

// Grid of project cards. The grid has 3 columns; when the count doesn't divide by 3,
// the first cards are made wide so the rows always fill (5 → 2 wide + 3, 2 → 2 wide, 4 → 4 wide).
export default function ProjectCards({ items }: { items: Project[] }) {
  const rest = items.length % 3;
  const wide = rest === 0 ? 0 : rest === 2 ? 2 : Math.min(4, items.length);
  return (
    <ul className="cards">
      {items.map((p, i) => {
        const isWide = i < wide;
        return (
          <li className={`card${isWide ? " card-wide" : ""}`} key={p.slug}>
            <div className="card-shot">
              <Image
                src={p.image}
                alt={p.imageAlt}
                width={1200}
                height={800}
                sizes={isWide ? "(max-width: 760px) 100vw, 560px" : "(max-width: 760px) 100vw, 370px"}
              />
            </div>
            <div className="card-body">
              <p className="card-meta">
                <span>{p.type}</span>
                <span className={p.url ? "tag tag-live" : "tag"}>{p.url ? "Live site" : "Internal tool"}</span>
              </p>
              <h3>
                <Link className="card-link" href={`/projects/${p.slug}`}>{p.title}</Link>
              </h3>
              <p className="card-summary">{p.summary}</p>
              <ul className="stack" aria-label="Built with">
                {p.stack.slice(0, 4).map((s) => <li key={s}>{s}</li>)}
              </ul>
              <span className="card-more" aria-hidden="true">
                {p.url ? `View project · ${new URL(p.url).hostname.replace(/^www\./, "")}` : "View project"} →
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
