import type { ReactNode } from "react";
import { HeroLayers } from "@/components/hero-layers";
import { MergeStack } from "@/components/merge-stack";
import { WorkDrawing } from "@/components/work-drawing";
import { getMergeRequests, type MergeRequest } from "@/lib/merge-requests";
import {
  achievements,
  education,
  experience,
  navItems,
  posts,
  profile,
  projects,
  skillGroups,
} from "@/lib/portfolio-data";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const resumeUrl = `${basePath}${profile.resume}`;

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function Entry({
  title,
  meta,
  children,
}: {
  title: string;
  meta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="entry">
      <div>
        <h3>{title}</h3>
        {meta}
      </div>
      {children}
    </article>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="points">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function MergeRequestList({
  status,
  items,
}: {
  status: "merged" | "open";
  items: MergeRequest[];
}) {
  if (items.length === 0) return null;
  return (
    <>
      <h3 className={`request-heading is-${status}`}>
        {items.length} {status}
      </h3>
      <ul className="request-list">
        {items.map((item) => (
          <li key={item.id}>
            <a href={item.url}>
              <span>!{item.id}</span>
              <span className="request-summary">{item.summary}</span>
              <span>{item.mergedAt ? dateFormat.format(new Date(item.mergedAt)) : "Open"}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export default async function HomePage() {
  const { merged, open } = await getMergeRequests();

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header>
        <nav className="site-nav" aria-label="Primary">
          <a className="site-name" href="#main">
            {profile.name}
          </a>
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href={resumeUrl}>Resume</a>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <div className="hero">
          <div>
            <h1>{profile.headline}</h1>
            <p className="hero-intro">{profile.intro}</p>
            <div className="actions">
              <a className="button" href="#projects">
                See projects
              </a>
              <a href={`mailto:${profile.email}`}>Email me</a>
            </div>
          </div>
          <HeroLayers />
        </div>

        <section id="experience">
          <h2>Experience</h2>
          {experience.map((job) => (
            <Entry
              key={job.organization}
              title={job.organization}
              meta={
                <>
                  <p>{job.role}</p>
                  <p>{job.period}</p>
                </>
              }
            >
              <Points items={job.points} />
            </Entry>
          ))}
        </section>

        <section id="projects" className="projects">
          <h2>Projects</h2>
          {projects.map((project) => (
            <Entry
              key={project.name}
              title={project.name}
              meta={
                <>
                  <p>{project.stack}</p>
                  {project.period ? <p>{project.period}</p> : null}
                  <p className="entry-links">
                    <a href={project.sourceUrl} aria-label={`${project.name} source`}>
                      Source
                    </a>
                    {project.demoUrl ? (
                      <a href={project.demoUrl} aria-label={`${project.name} live demo`}>
                        Live demo
                      </a>
                    ) : null}
                  </p>
                </>
              }
            >
              <Points items={project.points} />
              <WorkDrawing name={project.drawing} />
            </Entry>
          ))}
        </section>

        <section id="open-source">
          <h2>Open source</h2>
          <p className="section-intro">
            Community contributions to GitLab Runner, the agent that executes GitLab CI/CD jobs.
          </p>
          <div className="open-source-grid">
            <div>
              <MergeRequestList status="merged" items={merged} />
              <MergeRequestList status="open" items={open} />
            </div>
            <MergeStack merged={merged} open={open} />
          </div>
        </section>

        <section id="writing">
          <h2>Writing</h2>
          {posts.map((post) => (
            <article className="post" key={post.url}>
              <div>
                <h3>
                  <a href={post.url}>{post.title}</a>
                </h3>
                <p>
                  {post.summary} {post.published}
                </p>
              </div>
              <WorkDrawing name={post.drawing} />
            </article>
          ))}
        </section>

        <section id="achievements">
          <h2>Achievements</h2>
          {achievements.map((group) => (
            <Entry key={group.title} title={group.title}>
              <Points items={group.points} />
            </Entry>
          ))}
        </section>

        <section id="background" className="background">
          <h2>Education and skills</h2>
          <Entry title={education.school} meta={<p>{education.period}</p>}>
            <Points items={education.points} />
          </Entry>
          {skillGroups.map((group) => (
            <Entry key={group.title} title={group.title}>
              <p>{group.items}</p>
            </Entry>
          ))}
        </section>
      </main>

      <footer id="contact">
        <h2>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </h2>
        <div className="actions">
          <a href={profile.github}>GitHub</a>
          <a href={profile.gitlab}>GitLab</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={resumeUrl}>Resume</a>
        </div>
      </footer>
    </div>
  );
}
