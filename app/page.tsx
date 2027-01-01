import Link from "next/link";
import { Figure } from "@/components/figure";
import { HeroLayers } from "@/components/hero-layers";
import { news, profile } from "@/lib/portfolio-data";

const pages = [
  { href: "/about/", label: "about", text: "who I am, school, competitions and the tools I use" },
  { href: "/work/", label: "work", text: "OpenEverest and RoadGauge.ai" },
  {
    href: "/projects/",
    label: "projects",
    text: "an uptime monitor that checks from three cities, a multiplayer game server, a Go REST API, a compiler in the browser and an algorithms visualizer",
  },
  {
    href: "/open-source/",
    label: "open source",
    text: "changes I’ve sent to OpenEverest, GitLab Runner, Alibaba Open Code Review and others",
  },
  { href: "/writing/", label: "writing", text: "a post on the OpenEverest blog" },
  { href: "/contact/", label: "contact", text: "how to reach me" },
  { href: "/colophon/", label: "colophon", text: "how this site is made, and its changelog" },
];

export default function HomePage() {
  return (
    <>
      <h1>{profile.name}</h1>
      <p className="lede">{profile.headline}</p>

      <div className="home-intro">
        <div>
          <p>
            Hi. I build APIs, real-time systems and background workers, and the React interfaces that
            use them.
          </p>
          <p>
            Right now I’m the primary developer of{" "}
            <a href="https://github.com/openeverest/plugin-bench">Plugin Bench</a> at OpenEverest, a
            CNCF Sandbox project, where I was an LFX mentee from September to November 2026. Before
            that I was a backend intern at RoadGauge.ai.
          </p>
          <p>I study computer science at FAST NUCES in Karachi and graduate in 2027.</p>
          <p>
            My <a href={profile.resume}>resume</a> is one page. The quickest way to reach me is{" "}
            <a href={`mailto:${profile.email}`}>email</a>.
          </p>
        </div>
        <Figure
          number={1}
          caption="A request on its way down the stack I work in: React and Next.js, then Go and Node.js, then Redis and BullMQ, then PostgreSQL and MongoDB."
        >
          <HeroLayers />
        </Figure>
      </div>

      <h2>What’s new</h2>
      <ul className="dated">
        {news.map((item) => (
          <li key={item.date + item.text}>
            <time dateTime={item.date}>{item.date}</time> {item.text}
          </li>
        ))}
      </ul>

      <h2>On this site</h2>
      <ul className="pages">
        {pages.map((page) => (
          <li key={page.href}>
            <Link href={page.href}>{page.label}</Link> <span className="comment">{page.text}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
