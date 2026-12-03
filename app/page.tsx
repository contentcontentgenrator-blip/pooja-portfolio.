import Link from "next/link";
import type { CSSProperties } from "react";
import ProjectShot from "@/components/ProjectShot";
import LeadFlow from "@/components/LeadFlow";
import JsonLd from "@/components/JsonLd";
import { education, experience, profile, projects, siteUrl, skills, trace } from "@/data/profile";

export default function Home() {
  return (
    <>
      <JsonLd />

      {/* Hero with the request trace */}
      <section className="hero">
        <div className="wrap">
          <p className="hello">
            {profile.name}, {profile.role} in {profile.location}
          </p>
          <h1>{profile.headline}</h1>
          <p className="intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#work">See my projects</a>
            <a className="btn btn-line" href={profile.resume} download>Download resume (PDF)</a>
          </div>

          <figure className="trace" aria-labelledby="trace-cap">
            <figcaption id="trace-cap">
              <span className="trace-url">
                <span className="lock" aria-hidden="true" />
                What happens when someone opens a site I built
              </span>
              <span className="trace-note">I work on every step</span>
            </figcaption>
            <ol className="trace-rows">
              {trace.map((t, i) => (
                <li
                  key={t.step}
                  className="trace-row"
                  style={{ "--start": t.start, "--len": t.len, "--i": i } as CSSProperties}
                >
                  <span className="trace-label">
                    <strong>{t.step}</strong>
                    <small>{t.detail}</small>
                  </span>
                  <span className="trace-lane">
                    <span className={`trace-bar tone-${t.tone}`} />
                  </span>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </section>

      {/* Projects */}
      <section id="work" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Projects</h2>
            <p>Two CRMs that capture and close every website lead, the report websites that feed them, and an HR portal. All in daily use.</p>
          </div>
          <div className="projects">
            {projects.map((p) => (
              <article className="project" key={p.slug}>
                <div className="project-visual">
                  <ProjectShot project={p} />
                </div>
                <div className="project-body">
                  <p className="project-type">{p.type}</p>
                  <h3>
                    <Link className="project-title-link" href={`/projects/${p.slug}`}>{p.title}</Link>
                  </h3>
                  <p>{p.summary}</p>
                  <ul className="ticks">
                    {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <ul className="stack" aria-label="Built with">
                    {p.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                  {p.url ? (
                    <a className="visit" href={p.url} target="_blank" rel="noopener">
                      Visit {new URL(p.url).hostname}
                    </a>
                  ) : (
                    <p className="private">Internal company tool, so there&apos;s no public link. Happy to walk you through it.</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lead journey across the websites and both CRMs */}
      <section id="lead-flow" className="section section-tint flow-section">
        <div className="wrap">
          <LeadFlow />
        </div>
      </section>

      {/* Experience (resume) */}
      <section id="experience" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Experience</h2>
            <p>Five years of building, hosting and maintaining sites for real businesses.</p>
          </div>
          <ol className="timeline">
            {experience.map((job) => (
              <li className="job" key={job.company}>
                <div className="job-when">{job.dates}</div>
                <div className="job-what">
                  <h3>
                    {job.role}
                    <span>at {job.company}</span>
                  </h3>
                  <ul>
                    {job.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Skills + education */}
      <section id="skills" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Skills</h2>
            <p>Grouped by what they do for a website.</p>
          </div>
          <div className="skill-groups">
            {Object.entries(skills).map(([group, list]) => (
              <div className="skill-group" key={group}>
                <h3>{group}</h3>
                <ul>{list.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="edu">
            <h3>Education</h3>
            {education.map((ed) => (
              <p key={ed.title}>
                <strong>{ed.title}</strong> {ed.place}
                {ed.dates ? `, ${ed.dates}` : ""}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Contact: messages are emailed to you through FormSubmit (free, no setup) */}
      <section id="contact" className="section contact">
        <div className="wrap contact-in">
          <div className="contact-text">
            <h2>Let&apos;s talk</h2>
            <p>Hiring for a web developer role, or need a site built and launched? Send a message and I&apos;ll reply within a day.</p>
            <ul className="contact-list">
              <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}>{profile.phone}</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
              {profile.github && <li><a href={profile.github} target="_blank" rel="noopener">GitHub</a></li>}
            </ul>
          </div>

          <form className="form" method="post" action={`https://formsubmit.co/${profile.email}`}>
            <input type="hidden" name="_subject" value="New message from your portfolio" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value={`${siteUrl}/thanks`} />
            <div className="hp" aria-hidden="true">
              <label>Leave this empty <input type="text" name="_honey" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <label className="field">
              <span>Your name</span>
              <input type="text" name="name" required maxLength={80} autoComplete="name" />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" name="email" required maxLength={120} autoComplete="email" />
            </label>
            <label className="field">
              <span>Message</span>
              <textarea name="message" rows={5} required minLength={10} maxLength={3000} />
            </label>
            <button className="btn btn-solid" type="submit">Send message</button>
          </form>
        </div>
      </section>
    </>
  );
}
