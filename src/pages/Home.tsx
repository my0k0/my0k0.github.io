import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { education, experience, profile, projects, skills } from "../data";
import { posts } from "../lib/posts";
import PostList from "../components/PostList";
import { ArrowIcon, GitHubIcon, GradIcon, LinkedInIcon, MailIcon, ProjectIcon } from "../components/Icons";

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="section-head reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Projects />
      <LatestPosts />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="avatar reveal">
        <img src={profile.avatar} alt={`Portrait of ${profile.name}`} width={96} height={96} />
      </div>
      <p className="status reveal">
        <span className="dot" /> Currently at {profile.currentCompany}
      </p>
      <h1 className="reveal">
        Hi, I'm <span className="gradient-text">{profile.name}</span>
      </h1>
      <p className="lead reveal">
        A <strong>{profile.role}</strong> based in <strong>{profile.location}</strong>, building scalable,
        high-performance web applications with Angular, React, Next.js, TypeScript and C#. I care about clean
        code, smooth user experience, and shipping things that hold up in production.
      </p>
      <div className="hero-actions reveal">
        <Link className="btn btn-primary" to="/#contact">Get in touch</Link>
        <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noopener">View LinkedIn</a>
      </div>
      <ul className="socials reveal">
        <li><a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a></li>
        <li><a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a></li>
        <li><a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a></li>
      </ul>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience">
      <SectionHead eyebrow="01 — Career" title="Work Experience" />
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company} className={`tl-item reveal${job.current ? " current" : ""}`}>
            <span className="tl-date">{job.period}</span>
            <div className="tl-body">
              <h3>{job.company}</h3>
              <p className="tl-role">{job.role}</p>
              {job.summary && <p>{job.summary}</p>}
              {job.points && (
                <ul className="tl-points">
                  {job.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              )}
              {job.tags && (
                <div className="tags">
                  {job.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <SectionHead
        eyebrow="02 — Work"
        title="Selected Projects"
        sub="A few things I've built, from production business systems to hardware tinkering."
      />
      <div className="grid projects">
        {projects.map((p, i) => {
          const body = (
            <>
              <div className={`project-art art-${(i % 5) + 1}`} aria-hidden="true">
                <ProjectIcon name={p.icon} />
              </div>
              <div className="card-body">
                <div className="tags small">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
            </>
          );
          return p.href ? (
            <a key={p.title} href={p.href} target="_blank" rel="noopener" className="card project reveal">{body}</a>
          ) : (
            <article key={p.title} className="card project reveal">{body}</article>
          );
        })}
      </div>
    </section>
  );
}

function LatestPosts() {
  return (
    <section className="section" id="blog">
      <SectionHead eyebrow="03 — Writing" title="Latest Posts" sub="Notes on things I've built, broken and learned." />
      <PostList posts={posts.slice(0, 3)} />
      {posts.length > 0 && (
        <Link to="/blog" className="text-link reveal">
          View all posts <ArrowIcon />
        </Link>
      )}
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <SectionHead eyebrow="04 — Toolbox" title="Skills" />
      <div className="grid skills">
        {skills.map((s) => (
          <div key={s.group} className="card skill-group reveal">
            <h3>{s.group}</h3>
            <ul className="chips">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <SectionHead eyebrow="05 — Learning" title="Education & Certifications" />
      <div className="grid edu">
        <div className="card reveal">
          <div className="edu-icon" aria-hidden="true"><GradIcon /></div>
          <h3>{education.school}</h3>
          <p className="muted">{education.campus}</p>
        </div>
        <div className="card reveal">
          <h3>Certifications</h3>
          <ul className="cert-list">
            {education.certifications.map((c) => (
              <li key={c.name}><span>{c.issuer}</span> {c.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  // No backend: build a mailto link so the visitor's email app opens pre-filled.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = String(f.get("subject") || `Hello from ${f.get("name")}`);
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="section" id="contact">
      <div className="card contact reveal">
        <span className="eyebrow">06 — Contact</span>
        <h2>Let's build something together</h2>
        <p className="section-sub">
          Have a project, a role, or just a question? My inbox is open and I'll reply as soon as I can.
        </p>
        <form className="contact-form" onSubmit={onSubmit}>
          <div className="row">
            <label>Name<input type="text" name="name" required autoComplete="name" /></label>
            <label>Email<input type="email" name="email" required autoComplete="email" /></label>
          </div>
          <label>Subject<input type="text" name="subject" /></label>
          <label>Message<textarea name="message" rows={5} required /></label>
          <button className="btn btn-primary" type="submit">{sent ? "Opening your email app…" : "Send message"}</button>
          <p className="form-note">This opens your email app with the message filled in.</p>
        </form>
      </div>
    </section>
  );
}
