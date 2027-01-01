import type { Metadata } from "next";
import { FoldButtons } from "@/components/fold-buttons";
import { achievements, education, profile, skillGroups } from "@/lib/portfolio-data";

export const metadata: Metadata = { title: "about" };

export default function AboutPage() {
  return (
    <>
      <h1>About</h1>
      <p>
        I’m {profile.name}. I’m a backend engineer working in Go and the MERN stack, and I’m in my 7th
        semester of a BS in Computer Science at FAST NUCES in Karachi.
      </p>
      <p>
        Most of my work is on the backend: Go services, Node.js and Express APIs, queues, databases,
        and the Kubernetes and CI around them. When a project needs a front end I build it in React or
        Next.js. The parts I like most are the ones nobody sees: the queue that retries, the API that
        answers 429 when it is full, the cleanup that still runs after a timeout.
      </p>
      <p>Outside of work I do competitive programming and the occasional AI competition.</p>

      <div className="sections" id="about-sections">
        <FoldButtons scope="#about-sections" />
        <details open id="school">
          <summary>school</summary>
          <p>
            <strong>{education.school}</strong>. {education.degree}. {education.period}.
          </p>
          <p>{education.note}</p>
        </details>
        <details open id="competitions">
          <summary>competitions</summary>
          <ul>
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Profiles: [<a href={profile.codeforces}>Codeforces</a>] [<a href={profile.leetcode}>LeetCode</a>]
          </p>
        </details>
        <details id="tools">
          <summary>tools I use</summary>
          <dl className="tools">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <dt>{group.title}</dt>
                <dd>{group.items}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </>
  );
}
