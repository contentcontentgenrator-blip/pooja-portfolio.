import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectShot from "@/components/ProjectShot";
import LeadFlow from "@/components/LeadFlow";
import { getProject, profile, projects, siteUrl } from "@/data/profile";

// Build one page per project at deploy time (fast + great for SEO).
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const description = `${p.summary} Built with ${p.stack.join(", ")} by ${profile.name}.`;
  return {
    title: `${p.title} — ${p.type}`,
    description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { type: "article", url: `/projects/${p.slug}`, title: `${p.title} | ${profile.name}`, description },
    twitter: { card: "summary_large_image", title: `${p.title} | ${profile.name}`, description },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const others = projects.filter((o) => o.slug !== p.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: p.title,
        description: p.summary,
        image: `${siteUrl}${p.image}`,
        keywords: p.stack.join(", "),
        url: `${siteUrl}/projects/${p.slug}`,
        creator: { "@type": "Person", name: profile.name, "@id": `${siteUrl}/#person` },
        ...(p.url ? { sameAs: p.url } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${siteUrl}/#work` },
          { "@type": "ListItem", position: 3, name: p.title, item: `${siteUrl}/projects/${p.slug}` },
        ],
      },
    ],
  };

  return (
    <article className="detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumb">
          <Link href="/#work">All projects</Link>
        </nav>
        <header className="detail-head">
          <p className="project-type">{p.type}</p>
          <h1>{p.title}</h1>
          <p>{p.summary}</p>
        </header>

        <div className="detail-grid">
          <ProjectShot project={p} preload />
          <div>
            <section>
              <h2>What it does</h2>
              <ul className="ticks">{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </section>
            <section>
              <h2>Built with</h2>
              <ul className="stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            </section>
            <section>
              {p.url ? (
                <a className="btn btn-solid" href={p.url} target="_blank" rel="noopener">Visit {new URL(p.url).hostname}</a>
              ) : (
                <p className="private">This is an internal company tool, so there&apos;s no public link. I&apos;m happy to walk you through it in an interview.</p>
              )}
            </section>
          </div>
        </div>

        {p.leadFlow && (
          <section className="detail-flow">
            <LeadFlow />
          </section>
        )}

        <aside className="more">
          <h2>More projects</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}><Link href={`/projects/${o.slug}`}>{o.title}</Link></li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
