<div align="center">

# Abdul Moiz Hussain: Portfolio

An old-school personal homepage built with Next.js: paper, ink, one blue and a sidebar of buttons.

[View the live site](https://abdulmoizhussain.me) · [Report an issue](https://github.com/amh1k/amh1k.github.io/issues)

</div>

## About the site

The site presents backend work in Go and the MERN stack across a few small pages:
home, about, work, projects, writing, contact and a colophon with the site's changelog.

Every page is static HTML and reads fine without JavaScript. Collapsible sections
use the browser's own `<details>`. JavaScript adds the extras: a terminal
(backtick key), keyboard shortcuts (`?`), a light and dark switch, and a handful
of easter eggs. Progress on the eggs is kept in `localStorage` only.

The site also serves a small static API at `/api/me.json` and `/api/projects.json`,
generated from the same data as the pages, plus `/humans.txt` and `/robots.txt`.

The isometric drawings are SVG generated in code.

## Featured work

| Project | Focus |
| --- | --- |
| [Mithril Tiles](https://github.com/amh1k/mithril-tiles) | Server-authoritative multiplayer game in Go with WebSockets, PostgreSQL and a Next.js frontend |
| [Uptime Monitor](https://github.com/amh1k/keepalive-monitoring) | Node.js and Express uptime monitoring with Redis/BullMQ queues and a React dashboard |
| [ScadrialAPI](https://github.com/amh1k/ScadrialAPI) | Go REST API with PostgreSQL, authentication, RBAC, migrations and tests |
| [Durin’s Code](https://github.com/amh1k/DurinsCode) | Team C++17 compiler, ported to WebAssembly with a browser IDE and VM in TypeScript |
| [Algorithmic Analysis](https://github.com/amh1k/Daa-Project) | C++ divide-and-conquer algorithms with a Next.js visualization layer |

## Technology

- Next.js 16 with the App Router, as a static export
- React 19 and TypeScript
- Plain CSS with design tokens, no CSS framework
- Tinos and Courier Prime, self-hosted through `next/font`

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

`npm run build` writes the static site to `out/`. A `postbuild` step then adds a
note for people who view the page source, because React cannot render HTML comments.

## Project structure

```text
app/                       Pages, the 404 and 418 pages, API routes, metadata and styles
components/                Sidebar, footer, terminal, easter eggs and drawings
lib/portfolio-data.ts      Profile, work, project, writing and achievement content
lib/site.ts                Navigation, routes, easter egg list and footer proverbs
lib/isometric.tsx          Shapes used by the drawings
scripts/postbuild.mjs      Adds the view-source note to exported pages
tokens.css                 Colours, fonts and widths
```

## Deployment

Pushing to `main` builds the site and deploys `out/` to GitHub Pages at
abdulmoizhussain.me.

---

<div align="center">

Designed and built by [Abdul Moiz Hussain](https://github.com/amh1k).

</div>
