import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  FileText,
  Mail,
  MapPin,
  UserRound,
} from "lucide-react";
import { DotMorph } from "@/components/dot-morph";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  achievements,
  education,
  openCodeReview,
  ossActivityLedger,
  ossOrganizations,
  ossStats,
  profile,
  projects,
  skillGroups,
} from "@/lib/portfolio-data";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const withBasePath = (path: string) =>
  path.startsWith("/") ? `${basePath}${path}` : path;

const projectPriority = ["mithril", "monitor", "algorithms", "dsl", "go"];
const featuredProjects = [...projects].sort((first, second) => {
  const firstIndex = projectPriority.indexOf(first.visual);
  const secondIndex = projectPriority.indexOf(second.visual);
  return (
    (firstIndex === -1 ? projectPriority.length : firstIndex) -
    (secondIndex === -1 ? projectPriority.length : secondIndex)
  );
});

const organizationVisuals: Record<string, { logo: string; role: string }> = {
  "KubeStellar Console": {
    logo: "/images/oss/kubestellar.png",
    role: "CNCF ecosystem contributor",
  },
  "OpenEverest Documentation": {
    logo: "/images/oss/openeverest.png",
    role: "Documentation contributor",
  },
  "Kubeflow SDK": {
    logo: "/images/oss/kubeflow.png",
    role: "CNCF ecosystem contributor",
  },
  "Apache Magpie": {
    logo: "/images/oss/apache.png",
    role: "Apache contributor",
  },
  OpenSRE: {
    logo: "/images/oss/opensre.png",
    role: "Backend and SRE contributor",
  },
  Observal: {
    logo: "/images/oss/observal.jpg",
    role: "Observability contributor",
  },
};

const ossTimeline = [
  {
    name: openCodeReview.name,
    repositoryUrl: openCodeReview.repositoryUrl,
    category: "2026 · 15 authored PRs",
    role: "Flagship open-source contributor",
    logo: "/images/oss/alibaba.png",
    summary: openCodeReview.summary,
    pullRequests: ossActivityLedger.filter(
      (pullRequest) =>
        pullRequest.repository === openCodeReview.repository && pullRequest.status !== "closed",
    ),
  },
  ...ossOrganizations.map((organization) => ({
    ...organization,
    category: `2026 · ${organization.contributionCount}`,
    role: organizationVisuals[organization.name].role,
    logo: organizationVisuals[organization.name].logo,
  })),
];

function StatusMark({ status }: { status: "merged" | "open" | "closed" }) {
  return <span className={`status-mark status-${status}`}>{status}</span>;
}

export default function HomePage() {
  return (
    <main id="home" className="site-frame">
      <ScrollReveal />

      <header className="site-nav reveal" style={{ "--i": 0 } as React.CSSProperties}>
        <a className="brand" href="#home" aria-label="Abdul Moiz Hussain, home">
          <span aria-hidden="true">AM</span>
          <strong>Abdul Moiz Hussain</strong>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#open-source">Open source</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
        </nav>
        <ThemeToggle />
      </header>

      <section className="hero reveal" style={{ "--i": 1 } as React.CSSProperties}>
        <div className="hero-copy">
          <p className="command-line"><span>$</span> whoami</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">
            Backend-first full-stack engineer.
            <span> Open source contributor.</span>
          </p>
          <p className="hero-lede">
            I build reliable APIs, real-time systems, background workers, and
            complete web products. My upstream work spans Alibaba OpenCodeReview,
            CNCF projects, Apache tooling, and backend/SRE codebases.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#open-source">
              View contributions <ArrowDown aria-hidden="true" size={17} />
            </a>
            <a
              className="button-secondary"
              href={withBasePath(profile.resume)}
              target="_blank"
              rel="noreferrer"
            >
              Resume <FileText aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="social-row" aria-label="Professional profiles">
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Code2 aria-hidden="true" size={16} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <UserRound aria-hidden="true" size={16} /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" size={16} /> Email
            </a>
          </div>
          <DotMorph />
        </div>

        <aside className="hero-profile" aria-label="Profile summary">
          <figure className="portrait-frame">
            <Image
              src={withBasePath("/images/profile.jpeg")}
              alt="Portrait of Abdul Moiz Hussain"
              width={512}
              height={512}
              sizes="(min-width: 60rem) 320px, (min-width: 40rem) 280px, 72vw"
              priority
            />
          </figure>
          <div className="profile-readout">
            <p><span>focus</span> backend / distributed work</p>
            <p><span>location</span> Karachi, Pakistan</p>
            <p><span>status</span> open to engineering roles</p>
          </div>
        </aside>
      </section>

      <section className="oss-proof reveal" aria-label="Verified open source summary" style={{ "--i": 2 } as React.CSSProperties}>
        {ossStats.map((stat) => (
          <article key={stat.label}>
            <strong>{stat.value}</strong>
            <div>
              <span>{stat.label}</span>
              <small>{stat.detail}</small>
            </div>
          </article>
        ))}
      </section>

      <section className="open-source-section" id="open-source">
        <header className="section-intro" data-scroll-reveal>
          <p className="command-line"><span>$</span> git log --open-source</p>
          <h2>Upstream work that shipped.</h2>
          <p>
            Twenty merged pull requests across the verified set, led by sustained
            contributions to Alibaba OpenCodeReview and followed by CNCF,
            Kubernetes, Apache, observability, and SRE work.
          </p>
        </header>

        <div className="oss-timeline" data-scroll-reveal>
          {ossTimeline.map((organization) => (
            <article className="timeline-item" key={organization.name}>
              <div className="timeline-rail" aria-hidden="true">
                <Image
                  className="timeline-logo"
                  src={withBasePath(organization.logo)}
                  alt=""
                  width={80}
                  height={80}
                />
                <span className="timeline-line" />
              </div>
              <div className="timeline-content">
                <span className="timeline-date">{organization.category}</span>
                <h3>
                  <a href={organization.repositoryUrl} target="_blank" rel="noreferrer">
                    {organization.name} <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                </h3>
                <p className="timeline-role">{organization.role}</p>
                <p className="timeline-summary">{organization.summary}</p>
                <ul className="timeline-prs">
                  {organization.pullRequests.map((pullRequest) => (
                    <li key={pullRequest.id}>
                      <a href={pullRequest.href} target="_blank" rel="noreferrer">
                        <span>{pullRequest.title}</span>
                        <code>[PR #{pullRequest.id}]</code>
                        <StatusMark status={pullRequest.status} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <details className="activity-ledger" data-scroll-reveal>
          <summary>
            <span>
              <Code2 aria-hidden="true" size={18} /> Complete verified activity ledger
            </span>
            <small>30 authored PRs · merged, open, and closed kept distinct</small>
          </summary>
          <div className="ledger-head" aria-hidden="true">
            <span>PR</span><span>Repository</span><span>Contribution</span><span>Status</span>
          </div>
          <div className="ledger-body">
            {ossActivityLedger.map((pullRequest) => (
              <a href={pullRequest.href} target="_blank" rel="noreferrer" key={`${pullRequest.repository}-${pullRequest.id}`}>
                <span>#{pullRequest.id}</span>
                <span>{pullRequest.repository}</span>
                <strong>{pullRequest.title}</strong>
                <StatusMark status={pullRequest.status} />
              </a>
            ))}
          </div>
        </details>
      </section>

      <section className="projects-section" id="projects">
        <header className="section-intro" data-scroll-reveal>
          <p className="command-line"><span>$</span> ls ./selected-work</p>
          <h2>Products built end to end.</h2>
          <p>
            Open source proves I can work inside established systems. These projects
            show how I design and ship complete ones.
          </p>
        </header>

        <div className="project-list">
          {featuredProjects.map((project, index) => (
            <article className="project-entry" key={project.name} data-scroll-reveal>
              <figure className="project-media">
                {project.image ? (
                  <Image
                    src={withBasePath(project.image)}
                    alt={`${project.name} interface`}
                    width={1600}
                    height={900}
                    sizes="(min-width: 60rem) 48vw, 100vw"
                  />
                ) : null}
              </figure>
              <div className="project-copy">
                <div className="project-heading">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <small>{project.repo}</small>
                    <h3>{project.name}</h3>
                  </div>
                </div>
                <p>{project.description}</p>
                <ul>
                  {project.impact.map((impact) => <li key={impact}>{impact}</li>)}
                </ul>
                <div className="tag-row" aria-label={`${project.name} technologies`}>
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="project-links">
                  <a href={project.sourceUrl} target="_blank" rel="noreferrer">
                    <Code2 aria-hidden="true" size={16} /> Source
                  </a>
                  {project.demoUrl ? (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer">
                      Open project <ArrowUpRight aria-hidden="true" size={15} />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <header className="section-intro" data-scroll-reveal>
          <p className="command-line"><span>$</span> cat engineering.yaml</p>
          <h2>What I work with.</h2>
        </header>
        <div className="skills-matrix" data-scroll-reveal>
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article key={group.title}>
                <div>
                  <Icon aria-hidden="true" size={17} />
                  <h3>{group.title}</h3>
                </div>
                <p>{group.items.join(" · ")}</p>
              </article>
            );
          })}
        </div>

        <div className="credentials-grid" data-scroll-reveal>
          <div className="achievement-list" id="achievements">
            <h3>Competitive and academic record</h3>
            {achievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <article key={achievement.title}>
                  <Icon aria-hidden="true" size={18} />
                  <strong>{achievement.metric}</strong>
                  <div>
                    <h4>{achievement.title}</h4>
                    <p>{achievement.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <aside className="education-card">
            <span>education</span>
            <h3>{education.school}</h3>
            <p>{education.degree}</p>
            <p>{education.details.join(" · ")}</p>
            <strong>{education.period}</strong>
          </aside>
        </div>
      </section>

      <footer className="site-footer" id="contact" data-scroll-reveal>
        <div>
          <p className="command-line"><span>$</span> contact --direct</p>
          <h2>Let&apos;s build systems that hold up.</h2>
          <a className="footer-email" href={`mailto:${profile.email}`}>
            {profile.email} <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
        <div className="footer-meta">
          <p><MapPin aria-hidden="true" size={15} /> {profile.location}</p>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={withBasePath(profile.resume)} target="_blank" rel="noreferrer">Resume</a>
        </div>
      </footer>
    </main>
  );
}
