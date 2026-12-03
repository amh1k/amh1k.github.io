import type { DrawingName } from "@/components/work-drawing";

export const profile = {
  name: "Abdul Moiz Hussain",
  headline: "Backend engineer working in Go and the MERN stack.",
  intro:
    "I build APIs, real-time systems and background workers, and the React interfaces that use them. Most recently an LFX mentee at OpenEverest. Computer science at FAST NUCES in Karachi, graduating 2027.",
  email: "abdulmoizx97@gmail.com",
  github: "https://github.com/amh1k",
  gitlab: "https://gitlab.com/abdulmoizx97",
  linkedin: "https://www.linkedin.com/in/abdulmoizhussain",
  resume: "/abdul-moiz-resume.pdf",
};

export const navItems = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Open source", href: "#open-source" },
  { label: "Writing", href: "#writing" },
];

export const experience = [
  {
    organization: "LFX Mentorship, OpenEverest",
    role: "Software engineering mentee",
    period: "September to November 2026",
    points: [
      "Implemented authenticated asynchronous Go APIs and Kubernetes Job orchestration for database benchmarking.",
      "Introduced a shared driver contract for workload preparation and structured metrics across PostgreSQL, MySQL, MongoDB and MariaDB.",
      "Bounded concurrent runs with deadlines and resource and placement controls, with partial-creation rollback and Job and credential Secret cleanup.",
      "Built AMD64/ARM64 image pipelines with database integration tests and versioned container and Helm publishing.",
    ],
  },
  {
    organization: "RoadGauge.ai",
    role: "Backend engineering intern",
    period: "July to August 2026",
    points: [
      "Built JavaScript APIs with paginated endpoints for road surveys, processed measurements and generated reports.",
      "Built CSV, KML and GPX ingestion pipelines to normalize geospatial data for measurement and reporting.",
      "Developed asynchronous report generation on serverless Cloud Functions.",
    ],
  },
];

export type Project = {
  name: string;
  stack: string;
  period?: string;
  sourceUrl: string;
  demoUrl?: string;
  drawing: DrawingName;
  points: string[];
};

export const projects: Project[] = [
  {
    name: "Mithril Tiles",
    stack: "Go, Next.js",
    period: "June to July 2026",
    sourceUrl: "https://github.com/amh1k/mithril-tiles",
    demoUrl: "https://mithril-tiles.vercel.app/",
    drawing: "mithril",
    points: [
      "Built a server-authoritative game for 5 players per room, serializing shared state through event loops and channels over WebSockets.",
      "Secured WebSockets with sessions and one-time tickets, persisted games in PostgreSQL, and covered auth and gameplay with 137+ Go and TypeScript tests.",
    ],
  },
  {
    name: "Uptime Monitor",
    stack: "Node.js, React",
    period: "March to May 2026",
    sourceUrl: "https://github.com/amh1k/keepalive-monitoring",
    drawing: "uptime",
    points: [
      "Built a Node.js and Express backend with 11 API routes for uptime, latency, SSL expiry and incidents, plus a React dashboard.",
      "Implemented Redis/BullMQ check and notification pipelines, rate-limited to 10 jobs per second, with three-failure incident thresholds.",
      "Verified it with 37 Vitest tests: 21 unit, 13 integration and 3 end-to-end.",
    ],
  },
  {
    name: "ScadrialAPI",
    stack: "Go, PostgreSQL",
    sourceUrl: "https://github.com/amh1k/ScadrialAPI",
    drawing: "scadrial",
    points: [
      "Built a Go REST API with token authentication and role-based authorization.",
      "Documented endpoints with Swagger, with migration-driven database setup and end-to-end tests.",
    ],
  },
  {
    name: "Durin’s Code",
    stack: "C++, WebAssembly",
    period: "April to June 2026",
    sourceUrl: "https://github.com/amh1k/DurinsCode",
    demoUrl: "https://amh1k.github.io/DurinsCode/",
    drawing: "durin",
    points: [
      "Built a C++17 compiler and VM with two-pass semantic analysis, three-address code optimization and JSON bytecode.",
      "Compiled the toolchain to WebAssembly for a browser TypeScript IDE, validated with 49 automated tests.",
    ],
  },
  {
    name: "Algorithmic Analysis and Visualization",
    stack: "C++, TypeScript, Next.js",
    sourceUrl: "https://github.com/amh1k/Daa-Project",
    demoUrl: "https://huggingface.co/spaces/amh1k/daa-algorithm-visualizer",
    drawing: "algorithms",
    points: [
      "Built 13+ algorithms in C++, including Karatsuba and Closest Pair, with a dashboard that visualizes recursive state changes.",
      "Validated complexity with 40+ automated benchmarks on 1k+ datasets.",
    ],
  },
];

export type Post = {
  title: string;
  url: string;
  summary: string;
  published: string;
  drawing: DrawingName;
};

export const posts: Post[] = [
  {
    title: "Introducing Plugin Bench: Database Benchmarking in OpenEverest",
    url: "https://openeverest.io/blog/benchmark-databases-with-openeverest/",
    summary:
      "An extensible plugin for configuring, running and reviewing database benchmarks inside OpenEverest.",
    published: "Published on the OpenEverest blog, November 24, 2026.",
    drawing: "benchmark",
  },
];

export const achievements = [
  {
    title: "Competitive programming",
    points: [
      "Qualified for ICPC Regionals.",
      "3rd place, Coders Cup 2025.",
      "Solved 700+ problems across Codeforces, LeetCode and AtCoder. Codeforces Pupil.",
    ],
  },
  {
    title: "AI competitions",
    points: [
      "Champion, AI Grand Prix (Procom 2026), among 50+ teams.",
      "4th place, AI Got Talent (DevDay 2026), with a sentiment ensemble achieving 0.986 F1.",
    ],
  },
];

export const education = {
  school: "FAST NUCES, Karachi",
  period: "Expected graduation 2027",
  points: [
    "Bachelor of Science in Computer Science, 7th semester.",
    "GPA 3.68. Dean’s List of Honor for 5 semesters.",
  ],
};

export const skillGroups = [
  { title: "Languages", items: "Go, TypeScript, JavaScript, C++, Python, SQL" },
  {
    title: "Backend and data",
    items:
      "Node.js, Express, REST APIs, WebSockets, BullMQ, PostgreSQL, MySQL, MongoDB, Redis",
  },
  {
    title: "Infrastructure and testing",
    items: "Kubernetes, Helm, Docker, Linux, CI/CD, Git, Go Testing, Vitest, Testcontainers",
  },
  { title: "Web and deployment", items: "React, Next.js, Vite, WebAssembly, Vercel, Railway" },
];
