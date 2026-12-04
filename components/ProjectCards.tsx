import Link from "next/link";
import type { Project } from "@/data/profile";

// Projects as a numbered editorial list (no boxes): number, title + one-line summary,
// type + stack, and an arrow. The whole row is clickable through the title link.
export default function ProjectCards({ items }: { items: Project[] }) {
  return (
    <ol className="plist">
      {items.map((p, i) => (
        <li className="prow" key={p.slug}>
          <span className="prow-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <div className="prow-main">
            <h3>
              <Link className="prow-link" href={`/projects/${p.slug}`}>{p.title}</Link>
              {p.url && <span className="live" title="Live website">Live</span>}
            </h3>
            <p>{p.oneLine}</p>
          </div>
          <div className="prow-meta">
            <span className="prow-type">{p.type}</span>
            <span className="prow-stack">{p.stack.slice(0, 4).join(" · ")}</span>
          </div>
          <span className="prow-arrow" aria-hidden="true">→</span>
        </li>
      ))}
    </ol>
  );
}
