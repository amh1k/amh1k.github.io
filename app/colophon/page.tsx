import type { Metadata } from "next";
import { changelog, profile } from "@/lib/portfolio-data";
import { eggs } from "@/lib/site";

export const metadata: Metadata = { title: "colophon" };

export default function ColophonPage() {
  return (
    <>
      <h1>Colophon</h1>
      <p>
        This site is a Next.js static export: every page is plain HTML built ahead of time and served
        by GitHub Pages at abdulmoizhussain.me. It reads fine with JavaScript turned off. JavaScript
        only adds the extras.
      </p>
      <p>
        Body text is set in Tinos, which has the same measurements as Times New Roman. Code is set in
        Courier Prime. The drawings are SVG, written in code from a small isometric helper, not
        exported from a design tool.
      </p>
      <p>
        No analytics and no cookies. The theme you pick, your visit count and the easter eggs you find
        are kept in your browser’s local storage and never leave it. The source is on{" "}
        <a href={profile.source}>GitHub</a>.
      </p>

      <h2>For machines</h2>
      <ul>
        <li>
          <a href="/api/me.json">/api/me.json</a> <span className="comment">who I am, as JSON</span>
        </li>
        <li>
          <a href="/api/projects.json">/api/projects.json</a>{" "}
          <span className="comment">the projects page, as JSON</span>
        </li>
        <li>
          <a href="/humans.txt">/humans.txt</a> <span className="comment">credits</span>
        </li>
      </ul>

      <h2>Easter eggs</h2>
      <p>
        There are {eggs.length} of them. Press <kbd>?</kbd> to start, or open the terminal with{" "}
        <kbd>`</kbd> and type <code>eggs</code>.
      </p>

      <h2>Changelog</h2>
      <ul className="dated">
        {changelog.map((item) => (
          <li key={item.date}>
            <time dateTime={item.date}>{item.date}</time> {item.text}
          </li>
        ))}
      </ul>
    </>
  );
}
