import type { Metadata } from "next";
import { FoldButtons } from "@/components/fold-buttons";
import { openSource } from "@/lib/open-source";

export const metadata: Metadata = { title: "open source" };

const merged = (p: (typeof openSource)[number]) => p.contributions.filter((c) => c.merged).length;
const open = (p: (typeof openSource)[number]) => p.contributions.filter((c) => !c.merged).length;

const totalMerged = openSource.reduce((sum, p) => sum + merged(p), 0);
const totalOpen = openSource.reduce((sum, p) => sum + open(p), 0);

export default function OpenSourcePage() {
  return (
    <>
      <h1>Open source</h1>
      <p>
        Changes I’ve sent to projects I don’t own, from July 2026 on. {totalMerged} are merged and{" "}
        {totalOpen} are still in review. Plugin Bench, which I maintain, is on the{" "}
        <a href="/work/">work</a> page.
      </p>

      <table className="oss-table">
        <caption className="visually-hidden">Contributions by project</caption>
        <thead>
          <tr>
            <th scope="col">project</th>
            <th scope="col">merged</th>
            <th scope="col">open</th>
          </tr>
        </thead>
        <tbody>
          {openSource.map((project) => (
            <tr key={project.slug}>
              <th scope="row">
                <a href={`#${project.slug}`}>{project.name}</a>
              </th>
              <td>{merged(project) || "-"}</td>
              <td>{open(project) || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="sections" id="oss-list">
        <FoldButtons scope="#oss-list" />
        {openSource.map((project, index) => (
          <details key={project.slug} id={project.slug} className="project" open={index < 2}>
            <summary>
              <span className="project-name">{project.name}</span>{" "}
              <span className="comment">
                {[merged(project) && `${merged(project)} merged`, open(project) && `${open(project)} open`]
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </summary>
            <p className="role-meta">
              <em>{project.about}</em> [<a href={project.url}>project</a>]
            </p>
            <ul className="changes">
              {project.contributions.map((change) => (
                <li key={change.url}>
                  <a href={change.url}>{change.title}</a>{" "}
                  {change.merged ? (
                    <time dateTime={change.merged}>{change.merged}</time>
                  ) : (
                    <span className="status-open">open</span>
                  )}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </>
  );
}
