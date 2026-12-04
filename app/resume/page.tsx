import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { education, experience, groups, profile, projectsIn, siteUrl, skills, type Group } from "@/data/profile";

const description = `Resume of ${profile.name}, ${profile.role} in ${profile.location}: experience, PHP and CRM projects, skills and education.`;

export const metadata: Metadata = {
  title: "Resume",
  description,
  alternates: { canonical: "/resume" },
  openGraph: { type: "profile", url: "/resume", title: `Resume | ${profile.name}`, description },
};

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

// A one-page style resume built from data/profile.ts. It prints cleanly and is also
// what public/Pooja_Datal_Web_Developer.pdf is generated from.
export default function ResumePage() {
  return (
    <div className="resume-page">
      <div className="wrap resume-bar">
        <Link href="/">← Back to portfolio</Link>
        <div className="resume-actions">
          <PrintButton />
          <a className="btn btn-solid" href={profile.resume} download>Download PDF</a>
        </div>
      </div>

      <article className="resume" aria-label={`Resume of ${profile.name}`}>
        <header className="cv-head">
          <h1>{profile.name}</h1>
          <p className="cv-role">{profile.role}</p>
          <p className="cv-contact">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>{profile.phone}</span>
            <a href={profile.linkedin}>LinkedIn</a>
            {profile.github && <a href={profile.github}>GitHub</a>}
            {!siteUrl.includes("localhost") && <a href={siteUrl}>{host(siteUrl)}</a>}
            <span>{profile.location}</span>
          </p>
        </header>

        <section>
          <h2>Profile</h2>
          <p>{profile.summary}</p>
        </section>

        <section>
          <h2>Skills</h2>
          <ul className="cv-skills">
            {Object.entries(skills).map(([group, list]) => (
              <li key={group}>
                <strong>{group}:</strong> {list.join(", ")}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Experience</h2>
          {experience.map((job) => (
            <div className="cv-item" key={job.company}>
              <p className="cv-line">
                <strong>
                  {job.role} — {job.company}
                </strong>
                <em>{job.dates}</em>
              </p>
              <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Projects</h2>
          {(Object.keys(groups) as Group[]).map((g) => (
            <div className="cv-group" key={g}>
              <h3>{groups[g].title}</h3>
              {projectsIn(g).map((p) => (
                <div className="cv-item" key={p.slug}>
                  <p className="cv-line">
                    <strong>
                      {p.title}
                      {p.url ? (
                        <>
                          {" "}| <a href={p.url}>{host(p.url)}</a>
                        </>
                      ) : null}
                    </strong>
                    <em>{p.stack.join(", ")}</em>
                  </p>
                  <p className="cv-one">{p.oneLine}</p>
                </div>
              ))}
            </div>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          {education.map((ed) => (
            <p className="cv-line" key={ed.title}>
              <span>
                <strong>{ed.title}</strong>, {ed.place}
              </span>
              <em>{ed.dates}</em>
            </p>
          ))}
        </section>
      </article>
    </div>
  );
}
