import LeadFlow from "@/components/LeadFlow";
import JsonLd from "@/components/JsonLd";
import ProjectCards from "@/components/ProjectCards";
import { education, experience, groups, highlights, profile, projectsIn, seo, skills, stats } from "@/data/profile";

export default function Home() {
  return (
    <>
      <JsonLd />

      {/* Hero: compact intro with a dot-grid pattern behind */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="wrap">
          <div className="hero-text">
            {profile.status && (
              <p className="status">
                <span className="pulse" aria-hidden="true" />
                {profile.status}
              </p>
            )}
            <p className="hello">
              Hi, I&apos;m <strong>{profile.name}</strong>, {profile.role} in {profile.location}.
            </p>
            <h1>{profile.headline}</h1>
            <p className="intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="btn btn-solid" href="#crm">See my work</a>
              <a className="btn btn-line" href="/resume">View resume</a>
            </div>
            <dl className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

        </div>
      </section>

      {/* Moving strip of core skills (decorative; the full list is in the Skills section) */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((n) => (
            <ul key={n}>
              {highlights.map((s) => <li key={s}>{s}</li>)}
            </ul>
          ))}
        </div>
      </div>

      {/* CRM suite: the three CRM tools, then how a lead moves through them */}
      <section id="crm" className="section section-tint">
        <div className="wrap">
          <header className="section-head">
            <p className="eyebrow">Built end to end</p>
            <h2>{groups.crm.title}</h2>
            <p>{groups.crm.lead}</p>
          </header>
          <ProjectCards items={projectsIn("crm")} />
          <div id="lead-flow" className="crm-flow">
            <LeadFlow headingLevel={3} />
          </div>
        </div>
      </section>

      {/* Websites */}
      <section id="work" className="section">
        <div className="wrap">
          <header className="section-head">
            <p className="eyebrow">Live and in use</p>
            <h2>{groups.web.title}</h2>
            <p>{groups.web.lead}</p>
          </header>
          <ProjectCards items={projectsIn("web")} />
        </div>
      </section>

      {/* Automation and internal tools */}
      <section id="tools" className="section">
        <div className="wrap">
          <header className="section-head">
            <p className="eyebrow">Behind the scenes</p>
            <h2>{groups.tools.title}</h2>
            <p>{groups.tools.lead}</p>
          </header>
          <ProjectCards items={projectsIn("tools")} />
        </div>
      </section>

      {/* Technical SEO points, plus what this site itself does */}
      <section id="seo" className="section">
        <div className="wrap">
          <header className="section-head">
            <p className="eyebrow">Technical SEO</p>
            <h2>{seo.title}</h2>
            <p>{seo.lead}</p>
          </header>
          <ol className="seo-list">
            {seo.points.map((pt) => (
              <li className="seo-item" key={pt.title}>
                <h3>{pt.title}</h3>
                <p>{pt.detail}</p>
              </li>
            ))}
          </ol>
          <p className="seo-proof">
            <strong>This portfolio too:</strong>
            {seo.proof.map((x) => <span key={x}>{x}</span>)}
          </p>
        </div>
      </section>

      {/* Experience + skills side by side */}
      <section id="experience" className="section">
        <div className="wrap about">
          <div>
            <header className="section-head section-head-left">
              <p className="eyebrow">Resume</p>
              <h2>Experience</h2>
            </header>
            <ol className="timeline">
              {experience.map((job) => (
                <li className="job" key={job.company}>
                  <p className="job-when">{job.dates}</p>
                  <h3>
                    {job.role} <span>· {job.company}</span>
                  </h3>
                  <ul>
                    {job.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <aside id="skills" className="side">
            <header className="section-head section-head-left">
              <p className="eyebrow">Toolbox</p>
              <h2>Skills</h2>
            </header>
            {Object.entries(skills).map(([group, list]) => (
              <div className="skill-group" key={group}>
                <h3>{group}</h3>
                <ul className="stack">{list.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
            <div className="skill-group edu">
              <h3>Education</h3>
              {education.map((ed) => (
                <p key={ed.title}>
                  <strong>{ed.title}</strong>
                  <span>
                    {ed.place}
                    {ed.dates ? `, ${ed.dates}` : ""}
                  </span>
                </p>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* Contact: direct links only, no form */}
      <section id="contact" className="contact">
        <div className="contact-bg" aria-hidden="true" />
        <div className="wrap contact-in">
          <p className="eyebrow">Contact</p>
          <h2>Let&apos;s build something that works.</h2>
          <p className="contact-lead">
            Hiring for a web developer role, or need a site built and launched? Email or call me. I reply within a day.
          </p>
          <ul className="contact-links">
            <li>
              <a className="btn btn-bright" href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <a className="btn btn-ghost" href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}>{profile.phone}</a>
            </li>
            <li>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            </li>
            {profile.github && (
              <li>
                <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noopener">GitHub</a>
              </li>
            )}
            <li>
              <a className="btn btn-ghost" href={profile.resume} download>Resume (PDF)</a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
