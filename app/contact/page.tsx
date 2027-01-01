import type { Metadata } from "next";
import { profile } from "@/lib/portfolio-data";

export const metadata: Metadata = { title: "contact" };

const [user, domain] = profile.email.split("@");

export default function ContactPage() {
  return (
    <>
      <h1>Contact</h1>
      <p>Email is the best way to reach me.</p>
      <p className="email">
        <a href={`mailto:${profile.email}`}>
          {user}
          <span className="at" aria-hidden="true">
            {" "}
            [at]{" "}
          </span>
          <span className="visually-hidden">@</span>
          {domain.replace(".com", "")}
          <span className="at" aria-hidden="true">
            {" "}
            [dot]{" "}
          </span>
          <span className="visually-hidden">.</span>com
        </a>
      </p>
      <p className="comment">written the old way. clicking it works as usual.</p>

      <h2>Elsewhere</h2>
      <dl className="tools">
        <div>
          <dt>GitHub</dt>
          <dd>
            <a href={profile.github}>github.com/amh1k</a>
          </dd>
        </div>
        <div>
          <dt>LinkedIn</dt>
          <dd>
            <a href={profile.linkedin}>linkedin.com/in/abdulmoizhussain</a>
          </dd>
        </div>
        <div>
          <dt>Codeforces</dt>
          <dd>
            <a href={profile.codeforces}>codeforces.com/profile/amh1k</a>
          </dd>
        </div>
        <div>
          <dt>LeetCode</dt>
          <dd>
            <a href={profile.leetcode}>leetcode.com/u/abdulmoizx97</a>
          </dd>
        </div>
        <div>
          <dt>Resume</dt>
          <dd>
            <a href={profile.resume}>abdul-moiz-resume.pdf</a> <span className="comment">one page</span>
          </dd>
        </div>
      </dl>

      <h2>For machines</h2>
      <pre>
        <code>curl https://abdulmoizhussain.com/api/me.json</code>
      </pre>
    </>
  );
}
