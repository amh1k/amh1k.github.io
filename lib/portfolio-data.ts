import {
  Award,
  BadgeCheck,
  BrainCircuit,
  Code2,
  Database,
  GraduationCap,
  Server,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export type Project = {
  name: string;
  repo: string;
  description: string;
  impact: string[];
  tags: string[];
  sourceUrl: string;
  demoUrl?: string;
  image?: string;
  visual: "mithril" | "monitor" | "algorithms" | "api" | "dsl" | "go" | "llm";
};

export type Achievement = {
  title: string;
  label: string;
  metric: string;
  description: string;
  icon: LucideIcon;
};

export type OssPullRequest = {
  id: number;
  title: string;
  href: string;
  status: "merged" | "open" | "closed";
  impact: string;
};

export type OssOrganization = {
  name: string;
  repository: string;
  repositoryUrl: string;
  category: string;
  contributionCount: string;
  summary: string;
  pullRequests: OssPullRequest[];
};

export const profile = {
  name: "Abdul Moiz Hussain",
  initials: "AM",
  role: "Full-stack engineer with a backend focus",
  tagline:
    "I build full-stack products from the database and API layer through to responsive interfaces, with a bias for reliable backend systems, tested code, and measurable results.",
  email: "abdulmoizx97@gmail.com",
  phone: "+92 314 3559910",
  location: "Karachi, Pakistan",
  github: "https://github.com/amh1k",
  linkedin: "https://www.linkedin.com/in/abdulmoizhussain",
  resume: "/full_stack-2.pdf",
};

export const ossStats = [
  { value: "30", label: "authored PRs", detail: "verified contribution set" },
  { value: "20", label: "merged upstream", detail: "production and mainline" },
  { value: "5", label: "open / in review", detail: "active contribution work" },
  { value: "7", label: "upstream repositories", detail: "audited 11 Aug 2026" },
];

export const openCodeReview = {
  name: "Alibaba OpenCodeReview",
  repository: "alibaba/open-code-review",
  repositoryUrl: "https://github.com/alibaba/open-code-review",
  summary:
    "Sustained work across an AI-powered code-review CLI: language rules, CLI behavior, model support, configuration diagnostics, CI reliability, prompt quality, and the web viewer.",
  metrics: [
    { value: "10", label: "merged" },
    { value: "3", label: "open" },
    { value: "15", label: "authored" },
  ],
  tags: ["Go", "CLI", "AI review tooling", "CI", "React"],
  pullRequests: [
    {
      id: 569,
      title: "Add built-in Go review guidance",
      href: "https://github.com/alibaba/open-code-review/pull/569",
      status: "merged" as const,
      impact:
        "Added high-confidence review rules for concurrency, resources, correctness, boundaries, and security.",
    },
    {
      id: 588,
      title: "Warn when provider shadows LLM settings",
      href: "https://github.com/alibaba/open-code-review/pull/588",
      status: "merged" as const,
      impact:
        "Improved configuration diagnostics and added a safe path to unset the active provider.",
    },
    {
      id: 609,
      title: "Strip index headers from review prompts",
      href: "https://github.com/alibaba/open-code-review/pull/609",
      status: "merged" as const,
      impact:
        "Removed non-useful Git metadata from LLM input while preserving review-relevant hunks.",
    },
    {
      id: 779,
      title: "Add review comment tag filters",
      href: "https://github.com/alibaba/open-code-review/pull/779",
      status: "merged" as const,
      impact:
        "Added client-side severity and category filtering with empty-group cleanup for faster triage.",
    },
    {
      id: 566,
      title: "Add binary smoke testing to CI",
      href: "https://github.com/alibaba/open-code-review/pull/566",
      status: "merged" as const,
      impact:
        "Moved CI beyond compilation by exercising the built binary and core CLI entry points.",
    },
    {
      id: 542,
      title: "Recover from stale lazy-loaded chunks",
      href: "https://github.com/alibaba/open-code-review/pull/542",
      status: "merged" as const,
      impact:
        "Prevented blank pages after stale deployments with guarded reload and fallback behavior.",
    },
  ],
};

export const ossOrganizations: OssOrganization[] = [
  {
    name: "KubeStellar Console",
    repository: "kubestellar/console",
    repositoryUrl: "https://github.com/kubestellar/console",
    category: "CNCF Sandbox · multi-cluster Kubernetes",
    contributionCount: "2 merged",
    summary:
      "Large external refactors focused on decomposition, state boundaries, tests, localization, and reviewability.",
    pullRequests: [
      {
        id: 21992,
        title: "Split resources drill-down",
        href: "https://github.com/kubestellar/console/pull/21992",
        status: "merged",
        impact:
          "Separated orchestration, presentation, and state; reduced the main component to 228 lines and added focused tests.",
      },
      {
        id: 21893,
        title: "Split widget export modal content",
        href: "https://github.com/kubestellar/console/pull/21893",
        status: "merged",
        impact:
          "Decomposed a large UI modal into smaller, focused units for maintainability.",
      },
    ],
  },
  {
    name: "OpenEverest Documentation",
    repository: "openeverest/everest-doc",
    repositoryUrl: "https://github.com/openeverest/everest-doc",
    category: "CNCF Sandbox · Kubernetes database platform",
    contributionCount: "4 merged",
    summary:
      "Documentation-quality fixes with strict build verification across restore, backup, RBAC, diagrams, and dark-mode readability.",
    pullRequests: [
      {
        id: 372,
        title: "Fix PITR link on restore backup page",
        href: "https://github.com/openeverest/everest-doc/pull/372",
        status: "merged",
        impact: "Repaired the PostgreSQL PITR limitation link and verified its target anchor.",
      },
      {
        id: 371,
        title: "Fix database view backup links",
        href: "https://github.com/openeverest/everest-doc/pull/371",
        status: "merged",
        impact: "Corrected four broken backup and restore links plus obsolete anchors.",
      },
      {
        id: 370,
        title: "Fix documentation spelling errors",
        href: "https://github.com/openeverest/everest-doc/pull/370",
        status: "merged",
        impact: "Cleaned terminology and RBAC documentation with build verification.",
      },
      {
        id: 369,
        title: "Fix Mermaid rendering and dark-mode contrast",
        href: "https://github.com/openeverest/everest-doc/pull/369",
        status: "merged",
        impact: "Improved diagram rendering and readability in dark mode.",
      },
    ],
  },
  {
    name: "Kubeflow SDK",
    repository: "kubeflow/sdk",
    repositoryUrl: "https://github.com/kubeflow/sdk",
    category: "CNCF Graduated · Kubernetes AI platform",
    contributionCount: "1 open",
    summary:
      "Active Kubernetes platform work on Spark Connect service-account behavior, with maintainer labels already applied.",
    pullRequests: [
      {
        id: 672,
        title: "Default service-account fallback for Spark Connect",
        href: "https://github.com/kubeflow/sdk/pull/672",
        status: "open",
        impact: "Adds a Kubernetes-aware fallback for Spark Connect workloads.",
      },
    ],
  },
  {
    name: "Apache Magpie",
    repository: "apache/magpie",
    repositoryUrl: "https://github.com/apache/magpie",
    category: "Apache Software Foundation · developer tooling",
    contributionCount: "2 merged",
    summary:
      "Small, targeted reliability fixes in evaluation tooling and SourceHut integration.",
    pullRequests: [
      {
        id: 992,
        title: "Quote helper paths in skill evaluations",
        href: "https://github.com/apache/magpie/pull/992",
        status: "merged",
        impact: "Hardened helper-path handling in skill evaluation tooling.",
      },
      {
        id: 988,
        title: "Narrow SourceHut exception handlers",
        href: "https://github.com/apache/magpie/pull/988",
        status: "merged",
        impact: "Reduced overly broad exception handling for more precise failure behavior.",
      },
    ],
  },
  {
    name: "OpenSRE",
    repository: "Tracer-Cloud/opensre",
    repositoryUrl: "https://github.com/Tracer-Cloud/opensre",
    category: "Backend and SRE tooling",
    contributionCount: "2 merged",
    summary:
      "Backend and developer-facing clarity improvements in timeout handling and token accounting.",
    pullRequests: [
      {
        id: 4481,
        title: "Spell out MariaDB timeout constant unit",
        href: "https://github.com/Tracer-Cloud/opensre/pull/4481",
        status: "merged",
        impact: "Made timeout units explicit in backend code.",
      },
      {
        id: 4382,
        title: "Clarify token-accounting docstrings",
        href: "https://github.com/Tracer-Cloud/opensre/pull/4382",
        status: "merged",
        impact: "Improved developer-facing API documentation around token accounting.",
      },
    ],
  },
  {
    name: "Observal",
    repository: "Observal/Observal",
    repositoryUrl: "https://github.com/Observal/Observal",
    category: "Observability and CLI tooling",
    contributionCount: "1 open",
    summary:
      "Active test coverage work for sandbox CLI commands, marked as a first-time contribution.",
    pullRequests: [
      {
        id: 1630,
        title: "Add sandbox CLI command tests",
        href: "https://github.com/Observal/Observal/pull/1630",
        status: "open",
        impact: "Adds focused CLI test coverage for sandbox commands.",
      },
    ],
  },
];

const openCodeReviewActivity: Array<OssPullRequest & { repository: string }> = (
  [
    [779, "Viewer: add review comment tag filters", "merged"],
    [694, "CLI: use Cobra argument validation", "merged"],
    [666, "LLM: add GPT-5.6 models to the OpenAI provider", "merged"],
    [642, "Viewer: add repository search filter", "merged"],
    [609, "Diff: strip index headers from review prompts", "merged"],
    [588, "Config: warn when provider shadows LLM settings", "merged"],
    [572, "Rules: add Prisma schema review support", "merged"],
    [569, "Rules: add built-in Go review guidance", "merged"],
    [566, "CI: add binary smoke test", "merged"],
    [542, "Pages: recover from stale lazy-loaded chunks", "merged"],
    [802, "Delegate: guard JSON workflow against old CLI versions", "open"],
    [797, "Pages: serve install scripts from custom domain", "open"],
    [776, "Review: filter near-duplicate comments", "open"],
    [643, "Config: centralize supported config keys", "closed"],
    [568, "Go language review rules, earlier iteration", "closed"],
  ] as const
).map(([id, title, status]) => ({
  id,
  title,
  status,
  repository: "alibaba/open-code-review",
  href: `https://github.com/alibaba/open-code-review/pull/${id}`,
  impact: "",
}));

export const ossActivityLedger: Array<
  OssPullRequest & { repository: string }
> = [
  ...openCodeReviewActivity,
  ...ossOrganizations.flatMap((organization) =>
    organization.pullRequests.map((pullRequest) => ({
      ...pullRequest,
      repository: organization.repository,
    })),
  ),
  ...[
    {
      id: 671,
      title: "Spark service-account fallback, earlier iteration",
      href: "https://github.com/kubeflow/sdk/pull/671",
      status: "closed",
      impact: "",
      repository: "kubeflow/sdk",
    },
    {
      id: 4543,
      title: "Replace ExecutionVerdict Literal with StrEnum",
      href: "https://github.com/Tracer-Cloud/opensre/pull/4543",
      status: "closed",
      impact: "",
      repository: "Tracer-Cloud/opensre",
    },
    {
      id: 1629,
      title: "Sandbox CLI coverage, earlier iteration",
      href: "https://github.com/Observal/Observal/pull/1629",
      status: "closed",
      impact: "",
      repository: "Observal/Observal",
    },
  ] satisfies Array<OssPullRequest & { repository: string }>,
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education", href: "#education" },
];

export const stats = [
  { value: "700+", label: "Algorithmic problems solved" },
  { value: "5x", label: "Dean's List honors" },
  { value: "3rd", label: "Coders Cup 2025" },
  { value: "3.68", label: "Current GPA" },
];

export const aboutCards = [
  {
    icon: Server,
    title: "Backend engineering",
    text: "Node.js, Express, Go, Redis, BullMQ, PostgreSQL, MongoDB, authentication, queues, and production-minded APIs.",
  },
  {
    icon: Code2,
    title: "Full-stack delivery",
    text: "Next.js, React, and TypeScript interfaces connected to real data, tested workflows, and clear product boundaries.",
  },
  {
    icon: Database,
    title: "Systems foundations",
    text: "Database design, distributed workers, caching, testing, Docker, Linux, algorithms, and performance analysis.",
  },
];

export const skills = [
  "TypeScript",
  "JavaScript",
  "Python",
  "C++",
  "Go",
  "Next.js",
  "React",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Prisma",
  "BullMQ",
  "Redis",
  "Docker",
  "Vitest",
  "PyTorch",
  "TensorFlow",
  "Scikit-Learn",
  "NumPy",
  "Git",
  "Linux",
];

export const projects: Project[] = [
  {
    name: "Mithril Tiles",
    repo: "mithril-tiles",
    description:
      "Real-time multiplayer drawing and guessing game with a Go WebSocket backend, PostgreSQL persistence, and a TypeScript frontend.",
    impact: [
      "Used Go room actors for authoritative player, round, score, and game-lifecycle state.",
      "Built an authenticated Next.js BFF flow with HttpOnly session cookies and single-use WebSocket tickets.",
      "Persisted games, participants, rounds, and final scores in PostgreSQL.",
    ],
    tags: ["Go", "WebSockets", "PostgreSQL", "Next.js", "TypeScript"],
    sourceUrl: "https://github.com/amh1k/mithril-tiles",
    demoUrl: "https://mithril-tiles.vercel.app/",
    image: "/images/mithriltiles.png",
    visual: "mithril",
  },
  {
    name: "Uptime Monitor",
    repo: "keepalive-monitoring",
    description:
      "Distributed uptime monitoring system with a decoupled producer-consumer architecture for scalable heartbeat jobs.",
    impact: [
      "Built a full-stack uptime monitoring platform with a React 19/Vite dashboard and Node.js/Express backend, exposing 11 API routes for live status, latency trends, uptime reports, SSL expiry tracking, and incident alerts.",
      "Implemented two Redis/BullMQ pipelines for recurring checks and notifications, with a 10-jobs/second rate limit, HTTP/TLS validation, three-failure incident thresholds, and z-score anomaly detection over 10 checks.",
      "Authored 37 Vitest tests—21 unit, 13 integration, and 3 end-to-end—covering authentication, validation, notifications, worker behavior, SSL checks, and monitor state transitions.",
    ],
    tags: ["TypeScript", "Node.js", "BullMQ", "Redis", "Vitest"],
    sourceUrl: "https://github.com/amh1k/keepalive-monitoring",
    image: "/images/uptime-monitoring.png",
    visual: "monitor",
  },
  {
    name: "Algorithmic Analysis and Visualization",
    repo: "Daa-Project",
    description:
      "High-performance divide-and-conquer toolkit with C++ implementations and a Next.js visualization layer.",
    impact: [
      "Built 13+ algorithms including Karatsuba and Closest Pair.",
      "Visualized recursive state changes with a TypeScript dashboard.",
      "Validated complexity with 40+ automated benchmarks on 1k+ datasets.",
    ],
    tags: ["C++", "TypeScript", "Next.js", "Framer Motion", "Algorithms"],
    sourceUrl: "https://github.com/amh1k/Daa-Project",
    demoUrl: "https://huggingface.co/spaces/amh1k/daa-algorithm-visualizer",
    image: "/images/algo-project.png",
    visual: "algorithms",
  },
  {
    name: "Durin's Code",
    repo: "DurinsCode",
    description:
      "A C++ DSL that compiles interactive text adventures into playable game engines.",
    impact: [
      "Designed language rules for rooms, actions, inventory, and branching game states.",
      "Built a compiler-style pipeline for parsing adventure definitions.",
      "Published an interactive project page through GitHub Pages.",
    ],
    tags: ["C++", "DSL", "Compiler Design", "Game Engines"],
    sourceUrl: "https://github.com/amh1k/DurinsCode",
    demoUrl: "https://amh1k.github.io/DurinsCode/",
    image: "/images/durinsCode.png",
    visual: "dsl",
  },
  {
    name: "ScadrialAPI",
    repo: "ScadrialAPI",
    description:
      "Production-minded Go REST API with PostgreSQL, token auth, RBAC, Swagger docs, migrations, and E2E tests.",
    impact: [
      "Structured a Go service around clear API boundaries and database-backed workflows.",
      "Added token authentication and role-based authorization.",
      "Documented endpoints with Swagger and migration-driven database setup.",
    ],
    tags: ["Go", "PostgreSQL", "REST API", "RBAC", "Swagger"],
    sourceUrl: "https://github.com/amh1k/ScadrialAPI",
    image: "/images/scadrial.png",
    visual: "go",
  },
];

export const achievements: Achievement[] = [
  {
    title: "Competitive Programming",
    label: "Codeforces + LeetCode + AtCoder",
    metric: "700+",
    description:
      "Achieved Pupil rank on Codeforces and solved 700+ algorithmic problems across major judges.",
    icon: Code2,
  },
  {
    title: "ICPC and Coders Cup",
    label: "Regional qualification",
    metric: "3rd",
    description:
      "Qualified for ICPC Regionals and secured 3rd place in Coders Cup 2025 through algorithmic optimization.",
    icon: Trophy,
  },
  {
    title: "AI Grand Prix",
    label: "Procom 2026",
    metric: "Champion",
    description:
      "Led EDA and feature engineering, then built an auto-tuned XGBoost pipeline that outperformed 50+ teams.",
    icon: Award,
  },
  {
    title: "AI Got Talent",
    label: "DevDay 2026",
    metric: "0.986 F1",
    description:
      "Built a sentiment analysis ensemble with class-imbalance handling and secured 4th place.",
    icon: BrainCircuit,
  },
  {
    title: "Dean's List of Honor",
    label: "FAST NUCES",
    metric: "5x",
    description:
      "Awarded Dean's List of Honor for five semesters while maintaining a 3.68 GPA.",
    icon: BadgeCheck,
  },
];

export const education = {
  icon: GraduationCap,
  school: "FAST NUCES",
  degree: "Bachelor of Science in Computer Science",
  period: "Expected Graduation: 2027",
  details: [
    "6th semester",
    "GPA: 3.68",
    "Dean's List of Honor for 5 semesters",
  ],
};

export const contactLinks = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Resume", href: profile.resume },
];

export const skillGroups = [
  {
    icon: Server,
    title: "Backend",
    items: ["Node.js", "Express.js", "Go", "PostgreSQL", "MongoDB", "Redis", "BullMQ"],
  },
  {
    icon: Code2,
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Responsive UI"],
  },
  {
    icon: Database,
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Go", "Python", "C++", "SQL"],
  },
  {
    icon: BrainCircuit,
    title: "Engineering tools",
    items: ["Git", "Docker", "Linux", "Vitest", "Swagger", "Prisma", "Algorithms"],
  },
];
