import type { Metadata } from "next";
import { Figure } from "@/components/figure";
import { FoldButtons } from "@/components/fold-buttons";
import { LinkList } from "@/components/links";
import { WorkDrawing, drawingLabel } from "@/components/work-drawing";
import { projects } from "@/lib/portfolio-data";

export const metadata: Metadata = { title: "projects" };

export default function ProjectsPage() {
  return (
    <>
      <h1>Projects</h1>
      <p>Things I built on my own or with a small team. Each one has its source code linked.</p>
      <div className="sections" id="project-list">
        <FoldButtons scope="#project-list" />
        {projects.map((project, index) => (
          <details key={project.slug} id={project.slug} className="project" open={index < 2}>
            <summary>
              <span className="project-name">{project.name}</span>{" "}
              <span className="comment">{project.aside}</span>
            </summary>
            <div className="project-body">
              <div>
                <p className="role-meta">
                  <em>{project.stack}</em>
                  {project.period ? `. ${project.period}.` : "."} <LinkList links={project.links} />
                </p>
                <ul>
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <Figure number={index + 2} caption={`${drawingLabel(project.drawing)}.`}>
                <WorkDrawing name={project.drawing} />
              </Figure>
            </div>
          </details>
        ))}
      </div>
    </>
  );
}
