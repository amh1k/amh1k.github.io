<div align="center">

# Abdul Moiz Hussain — Portfolio

A minimal engineering portfolio built with Next.js: black, white and one blue.

[View the live portfolio](https://abdulmoizhussain.me) · [Report an issue](https://github.com/amh1k/portfolioMinimal/issues)

</div>

## About the site

This portfolio presents backend work in Go and the MERN stack: experience,
projects, open source contributions to GitLab Runner, writing, achievements,
education and skills.

The isometric drawings are SVG generated in code. Merge request statuses come
from GitLab's public API at build time, with `lib/merge-requests.snapshot.json`
as the fallback. The deploy workflow also runs weekly so statuses stay current.

## Featured work

The portfolio currently highlights five projects:

| Project | Focus |
| --- | --- |
| [Mithril Tiles](https://github.com/amh1k/mithril-tiles) | Real-time multiplayer drawing game with Go room actors, WebSockets, PostgreSQL, and a Next.js frontend |
| [Keepalive](https://github.com/amh1k/keepalive-monitoring) | Distributed uptime monitoring with BullMQ workers, Redis, tests, metrics, and incident tracking |
| [Algorithmic Analysis](https://github.com/amh1k/Daa-Project) | C++ divide-and-conquer algorithms with a Next.js visualization layer |
| [Durin’s Code](https://github.com/amh1k/DurinsCode) | C++ domain-specific language for interactive text adventures |
| [ScadrialAPI](https://github.com/amh1k/ScadrialAPI) | Production-minded Go REST API with PostgreSQL, authentication, RBAC, migrations, and tests |

## Technology

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4 (base reset) and native CSS design tokens
- Host Grotesk, self-hosted through `next/font`
- Static export

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verify

```bash
npm run lint
npm run build
```

`npm run build` generates a static export because `next.config.ts` uses
`output: "export"`.

## Project structure

```text
app/                       Page, metadata, favicon, and global styles
components/                Hero layers, project drawings, and merge request stack
lib/portfolio-data.ts      Profile, experience, project, and achievement content
lib/merge-requests.ts      GitLab Runner merge requests and their summaries
lib/isometric.tsx          Shapes used by the drawings
tokens.css                 Colours, type sizes, and spacing
profile_readme.md          Separate GitHub profile README draft
```

## Deployment

The generated static site can be deployed to any static host. Set
`NEXT_PUBLIC_BASE_PATH` when deploying below a subpath; root-domain deployments
can leave it unset.

---

<div align="center">

Designed and built by [Abdul Moiz Hussain](https://github.com/amh1k).

</div>
