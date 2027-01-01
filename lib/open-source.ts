// Contributions to projects I don't own, taken from GitHub and GitLab on 2027-01-01.
// Plugin Bench is left out here because it is on the work page.

export type Contribution = {
  title: string;
  url: string;
  /** YYYY-MM-DD when merged. Missing means the change is still open. */
  merged?: string;
};

export type OpenSourceProject = {
  slug: string;
  name: string;
  url: string;
  about: string;
  contributions: Contribution[];
};

const gh = (repo: string, n: number) => `https://github.com/${repo}/pull/${n}`;
const gl = (n: number) => `https://gitlab.com/gitlab-org/gitlab-runner/-/merge_requests/${n}`;

export const openSource: OpenSourceProject[] = [
  {
    slug: "openeverest",
    name: "OpenEverest",
    url: "https://github.com/openeverest",
    about: "An open source platform for running databases on Kubernetes. CNCF Sandbox.",
    contributions: [
      { title: "Add typed backup and restore state enums", url: gh("openeverest/openeverest", 2933), merged: "2026-08-25" },
      { title: "Enable TLS transport encryption in the MariaDB provider", url: gh("openeverest/provider-mariadb", 46), merged: "2026-08-23" },
      { title: "Show OpenEverest MongoDB instances in the MongoDB explorer plugin", url: gh("openeverest/plugin-mongodb-explorer", 13), merged: "2026-09-18" },
      { title: "Support spaced repository paths on release-2.0", url: gh("openeverest/openeverest", 2812), merged: "2026-08-17" },
      { title: "Fix dev-up with spaced repository paths", url: gh("openeverest/openeverest", 2790), merged: "2026-08-16" },
      { title: "Blog post introducing Plugin Bench", url: gh("openeverest/openeverest.github.io", 403), merged: "2026-12-01" },
      { title: "Add a PostgreSQL landing page to the website", url: gh("openeverest/openeverest.github.io", 149), merged: "2026-08-30" },
      { title: "Add a public extension hub catalog to the website", url: gh("openeverest/openeverest.github.io", 123), merged: "2026-08-17" },
      { title: "Fix database view backup links in the docs", url: gh("openeverest/everest-doc", 371), merged: "2026-08-02" },
      { title: "Fix the PITR link on the restore backup docs page", url: gh("openeverest/everest-doc", 372), merged: "2026-08-02" },
      { title: "Fix Mermaid diagram rendering and dark-mode contrast in the docs", url: gh("openeverest/everest-doc", 369), merged: "2026-08-01" },
    ],
  },
  {
    slug: "gitlab-runner",
    name: "GitLab Runner",
    url: "https://gitlab.com/gitlab-org/gitlab-runner",
    about: "The agent that runs GitLab CI/CD jobs.",
    contributions: [
      { title: "Rebuild nested test fixture images and use them in integration tests", url: gl(8018), merged: "2026-12-24" },
      { title: "Cover request slot release before job execution", url: gl(8041), merged: "2026-12-15" },
      { title: "Fix variable inheritance for postrelease triggers", url: gl(8020), merged: "2026-12-03" },
      { title: "Make stable GitLab releases retryable", url: gl(7900), merged: "2026-11-24" },
      { title: "Retry the missing service image test after Docker Hub resets", url: gl(7897), merged: "2026-11-23" },
      { title: "Move the feature flags docs generator into Mage", url: gl(7891), merged: "2026-11-21" },
      { title: "Allow stable bridge job failures", url: gl(7853), merged: "2026-11-20" },
      { title: "Preserve job PATH in helper environments", url: gl(7847), merged: "2026-11-17" },
      { title: "Flush the S3 v2 client cache on config reload", url: gl(8111) },
      { title: "Classify container startup and secret configuration errors", url: gl(8032) },
      { title: "Allow Docker Autoscaler suspension without state storage", url: gl(7965) },
      { title: "Stop reporting Vault and OpenBao redirects as missing secrets", url: gl(7893) },
    ],
  },
  {
    slug: "open-code-review",
    name: "Alibaba Open Code Review",
    url: "https://github.com/alibaba/open-code-review",
    about: "A code review tool that pairs deterministic pipelines with an LLM agent.",
    contributions: [
      { title: "Serve install scripts from the custom domain", url: gh("alibaba/open-code-review", 797), merged: "2026-08-14" },
      { title: "Add review comment tag filters to the viewer", url: gh("alibaba/open-code-review", 779), merged: "2026-08-10" },
      { title: "Add a repository search filter to the viewer", url: gh("alibaba/open-code-review", 642), merged: "2026-08-04" },
      { title: "Use Cobra validation for parent commands", url: gh("alibaba/open-code-review", 694), merged: "2026-08-03" },
      { title: "Add GPT-5.6 models to the OpenAI provider", url: gh("alibaba/open-code-review", 666), merged: "2026-08-03" },
      { title: "Warn when the active provider shadows LLM settings", url: gh("alibaba/open-code-review", 588), merged: "2026-07-30" },
      { title: "Strip index headers from review prompts", url: gh("alibaba/open-code-review", 609), merged: "2026-07-30" },
      { title: "Add built-in Go review guidance", url: gh("alibaba/open-code-review", 569), merged: "2026-07-29" },
      { title: "Add Prisma schema review support", url: gh("alibaba/open-code-review", 572), merged: "2026-07-29" },
      { title: "Add a binary smoke test to CI", url: gh("alibaba/open-code-review", 566), merged: "2026-07-29" },
      { title: "Handle stale lazy-loaded chunks on the pages site", url: gh("alibaba/open-code-review", 542), merged: "2026-07-28" },
    ],
  },
  {
    slug: "harbor-cli",
    name: "Harbor CLI",
    url: "https://github.com/goharbor/harbor-cli",
    about: "The official command line for the Harbor container registry.",
    contributions: [
      { title: "Remove “none” from the context switch command usage", url: gh("goharbor/harbor-cli", 1073), merged: "2026-11-24" },
    ],
  },
  {
    slug: "magpie",
    name: "Apache Magpie",
    url: "https://github.com/apache/magpie",
    about: "An agent-assisted maintainership framework for Apache projects.",
    contributions: [
      { title: "Narrow sourcehut exception handlers", url: gh("apache/magpie", 988), merged: "2026-07-30" },
      { title: "Quote helper paths in skill evals", url: gh("apache/magpie", 992), merged: "2026-07-28" },
    ],
  },
  {
    slug: "kubestellar",
    name: "KubeStellar Console",
    url: "https://github.com/kubestellar/console",
    about: "A console for managing workloads across Kubernetes clusters.",
    contributions: [
      { title: "Split the resources drill-down", url: gh("kubestellar/console", 21992), merged: "2026-07-30" },
      { title: "Split the widget export modal content", url: gh("kubestellar/console", 21893), merged: "2026-07-29" },
    ],
  },
  {
    slug: "opensre",
    name: "OpenSRE",
    url: "https://github.com/Tracer-Cloud/opensre",
    about: "An open source agent for CI/CD reliability.",
    contributions: [
      { title: "Spell out the MariaDB timeout constant unit", url: gh("Tracer-Cloud/opensre", 4481), merged: "2026-07-29" },
      { title: "Clarify token accounting docstrings", url: gh("Tracer-Cloud/opensre", 4382), merged: "2026-07-27" },
    ],
  },
  {
    slug: "minikube",
    name: "minikube",
    url: "https://github.com/kubernetes/minikube",
    about: "Runs Kubernetes locally.",
    contributions: [
      { title: "Fix storage provisioner image platforms", url: gh("kubernetes/minikube", 23568) },
    ],
  },
];
