import type { Metadata } from "next";
import { FoldButtons } from "@/components/fold-buttons";
import { LinkList } from "@/components/links";
import { work } from "@/lib/portfolio-data";

export const metadata: Metadata = { title: "work" };

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function WorkPage() {
  return (
    <>
      <h1>Work</h1>
      <div className="sections" id="work-sections">
        <FoldButtons scope="#work-sections" />
        {work.map((role) => (
          <section key={role.organization} className="role" id={slug(role.organization)}>
            <h2>
              {role.organization}
              {role.note ? <span className="note"> ({role.note})</span> : null}
            </h2>
            <p className="role-meta">
              <em>{role.title}</em>. {role.period}. {role.place}.{" "}
              {role.links ? <LinkList links={role.links} /> : null}
            </p>
            {role.nested ? (
              <p className="role-meta">
                <em>{role.nested.title}</em>. {role.nested.period}.
              </p>
            ) : null}
            {role.summary ? <p>{role.summary}</p> : null}
            <ul>
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <details>
              <summary>
                more <span className="comment">{role.more.length} lines</span>
              </summary>
              <ul>
                {role.more.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
          </section>
        ))}
      </div>
    </>
  );
}
