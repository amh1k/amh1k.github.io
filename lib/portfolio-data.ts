import type { DrawingName } from "@/components/work-drawing";

export const profile = {
  name: "Abdul Moiz Hussain",
  headline: "Backend engineer working in Go and the MERN stack.",
  tagline: "backend engineer, Go and MERN",
  email: "abdulmoizx97@gmail.com",
  github: "https://github.com/amh1k",
  linkedin: "https://www.linkedin.com/in/abdulmoizhussain",
  codeforces: "https://codeforces.com/profile/amh1k",
  leetcode: "https://leetcode.com/u/abdulmoizx97/",
  resume: "/abdul-moiz-resume.pdf",
  location: "Karachi, Pakistan",
  source: "https://github.com/amh1k/amh1k.github.io",
};

export type Link = { label: string; href: string };

export type Role = {
  organization: string;
  note?: string;
  title: string;
  period: string;
  place: string;
  links?: Link[];
  nested?: { title: string; period: string };
  summary?: string;
  points: string[];
  more: string[];
};

export const work: Role[] = [
  {
    organization: "OpenEverest",
    note: "CNCF Sandbox",
    title: "Contributor and primary developer of Plugin Bench",
    period: "August 2026 to present",
    place: "Remote",
    links: [
      { label: "source", href: "https://github.com/openeverest/plugin-bench" },
      {
        label: "launch post",
        href: "https://openeverest.io/blog/benchmark-databases-with-openeverest/",
      },
    ],
    nested: {
      title: "Software engineering mentee, LFX Mentorship",
      period: "September to November 2026",
    },
    summary:
      "Plugin Bench is a Go and React/TypeScript tool that runs database benchmarks as Kubernetes Jobs. I develop and maintain it, and review and merge its pull requests.",
    points: [
      "Built async run APIs that use the caller’s own token for credentials, cap concurrent runs, and return HTTP 429 when full.",
      "Implemented the client-go Job lifecycle: per-run Secrets, node affinity, log collection, deadlines, rollback, and cleanup that is still attempted after timeouts.",
      "Designed a driver interface that keeps benchmark tools out of the Kubernetes code, supporting pgbench, Sysbench, go-ycsb and HammerDB across PostgreSQL, MySQL, MongoDB and MariaDB.",
    ],
    more: [
      "Automated GitHub Actions releases with integration tests, AMD64/ARM64 images and Helm chart publishing.",
      "Added default TLS encryption to the MariaDB provider and typed backup and restore states to the core platform.",
    ],
  },
  {
    organization: "RoadGauge.ai",
    title: "Backend engineering intern",
    period: "July to November 2026",
    place: "Remote",
    points: [
      "Contributed defect filtering and a validated multi-project endpoint to a NestJS and PostgreSQL backend.",
      "Built a tested statistics API with MySQL aggregation, permission checks and input validation.",
      "Developed project search with database pagination, stable ordering and parameterized queries.",
    ],
    more: [
      "Fixed report filtering to match records on a composite key instead of a non-unique ID.",
      "Developed paginated JavaScript APIs for survey data, processed measurements and reports.",
      "Built CSV, KML and GPX ingestion pipelines and async report generation with Cloud Functions.",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  stack: string;
  aside: string;
  period?: string;
  links: Link[];
  drawing: DrawingName;
  points: string[];
};

export const projects: Project[] = [
  {
    slug: "keepalive",
    name: "Keepalive",
    stack: "Go, TypeScript, Express, React, PostgreSQL, Redis, AWS Lambda",
    aside: "uptime monitoring from three cities",
    period: "March 2026 to now",
    links: [
      { label: "live site", href: "https://kalive.dev" },
      { label: "source", href: "https://github.com/amh1k/keepalive-monitoring" },
    ],
    drawing: "uptime",
    points: [
      "Checks each site from Frankfurt, Virginia and Singapore at once. Two cities must fail for a round to count as down, and two down rounds in a row open an incident.",
      "Go scheduler and evaluator, with probes on AWS Lambda that time DNS, connect, TLS and the first byte. Each verdict, incident and alert is saved in one PostgreSQL transaction.",
      "Leader and standby copies elected with Postgres advisory locks, so a crashed leader is replaced at once. Alerts by email, Discord, Slack and signed webhooks, with retries.",
      "An Express API streams live results to a React dashboard. The live site has a demo without sign-up: break a test site and watch the incident open.",
    ],
  },
  {
    slug: "mithril-tiles",
    name: "Mithril Tiles",
    stack: "Go, Next.js, PostgreSQL, WebSockets",
    aside: "one event loop per room",
    period: "June to July 2026",
    links: [
      { label: "source", href: "https://github.com/amh1k/mithril-tiles" },
      { label: "live demo", href: "https://mithril-tiles.vercel.app/" },
    ],
    drawing: "mithril",
    points: [
      "A server-authoritative game for five players per room. Room state is serialized through event loops, and players who reconnect get a snapshot.",
      "WebSockets are secured with one-time tickets, games are persisted in PostgreSQL, and there are 137+ Go and TypeScript tests.",
    ],
  },
  {
    slug: "scadrial-api",
    name: "ScadrialAPI",
    stack: "Go, PostgreSQL",
    aside: "tokens at the gate",
    links: [{ label: "source", href: "https://github.com/amh1k/ScadrialAPI" }],
    drawing: "scadrial",
    points: [
      "A Go REST API with token authentication and role-based authorization.",
      "Endpoints documented with Swagger, with migration-driven database setup and end-to-end tests.",
    ],
  },
  {
    slug: "durins-code",
    name: "Durin’s Code",
    stack: "C++17, WebAssembly, TypeScript",
    aside: "a compiler that runs in a tab",
    period: "April to June 2026",
    links: [
      { label: "source", href: "https://github.com/amh1k/DurinsCode" },
      { label: "live demo", href: "https://abdulmoizhussain.com/DurinsCode/" },
    ],
    drawing: "durin",
    points: [
      "A three-person C++17 compiler project. I owned the lexer and the recursive-descent parser, with their tests.",
      "I ported the team’s compiler to WebAssembly and built its browser IDE and VM in TypeScript.",
    ],
  },
  {
    slug: "algorithms",
    name: "Algorithmic Analysis and Visualization",
    stack: "C++, TypeScript, Next.js",
    aside: "divide, then conquer",
    links: [
      { label: "source", href: "https://github.com/amh1k/Daa-Project" },
      { label: "live demo", href: "https://huggingface.co/spaces/amh1k/daa-algorithm-visualizer" },
    ],
    drawing: "algorithms",
    points: [
      "13+ algorithms in C++, including Karatsuba and Closest Pair, with a dashboard that visualizes recursive state changes.",
      "Complexity validated with 40+ automated benchmarks on 1k+ datasets.",
    ],
  },
];

export type Post = {
  title: string;
  url: string;
  venue: string;
  date: string;
  summary: string;
  drawing: DrawingName;
};

export const posts: Post[] = [
  {
    title: "Introducing Plugin Bench: Database Benchmarking in OpenEverest",
    url: "https://openeverest.io/blog/benchmark-databases-with-openeverest/",
    venue: "the OpenEverest blog",
    date: "2026-11-24",
    summary:
      "An extensible plugin for configuring, running and reviewing database benchmarks inside OpenEverest.",
    drawing: "benchmark",
  },
];

export const achievements = [
  "Qualified for ICPC Regionals.",
  "3rd place, Coders Cup 2025.",
  "700+ problems solved. Pupil on Codeforces.",
  "Champion, AI Grand Prix (Procom 2026), among 50+ teams.",
  "4th place, AI Got Talent (DevDay 2026), with a sentiment-analysis ensemble scoring 0.986 F1.",
];

export const education = {
  school: "FAST NUCES, Karachi",
  degree: "Bachelor of Science in Computer Science, 7th semester",
  period: "Expected graduation 2027",
  note: "GPA 3.68. Dean’s List of Honor for 5 semesters.",
};

export const skillGroups = [
  { title: "languages", items: "Go, TypeScript, JavaScript, C++, Python, SQL" },
  {
    title: "backend and data",
    items:
      "Node.js, NestJS, Express, REST APIs, WebSockets, BullMQ, PostgreSQL, MySQL, MongoDB, Redis",
  },
  {
    title: "infrastructure and testing",
    items:
      "Kubernetes, Helm, Docker, Linux, GitHub Actions, CI/CD, Git, Go testing, Vitest, Testcontainers",
  },
  { title: "web and deployment", items: "React, Next.js, Vite, WebAssembly, Vercel, Railway" },
];

/** Dated, real events. Newest first. */
export const news = [
  { date: "2027-01-01", text: "Rebuilt this site as a plain, hand-made homepage." },
  { date: "2026-11-24", text: "Wrote “Introducing Plugin Bench” for the OpenEverest blog." },
  { date: "2026-11", text: "Finished the LFX Mentorship at OpenEverest." },
  { date: "2026-08", text: "Started on Plugin Bench at OpenEverest." },
  { date: "2026-07", text: "Started as a backend engineering intern at RoadGauge.ai." },
];

/** This site's own history, from its git log. */
export const changelog = [
  { date: "2027-01-01", text: "Rebuilt as an old-school homepage, with a terminal, an open source page and a static JSON API." },
  { date: "2026-12-03", text: "Black, white and blue redesign around Go and MERN work, with isometric drawings." },
  { date: "2026-08-11", text: "Redesign around open source work, with a dark palette and an animated hero." },
  { date: "2026-07-16", text: "Backend-focused redesign with project showcases." },
  { date: "2026-06-19", text: "First version, deployed to GitHub Pages on a custom domain." },
];
