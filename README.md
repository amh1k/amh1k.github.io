<div align="center">

# Abdul Moiz Hussain: Portfolio

An old-school personal homepage built with Next.js: paper, ink, one blue and a sidebar of buttons.

[View the live site](https://abdulmoizhussain.com) · [Report an issue](https://github.com/amh1k/amh1k.github.io/issues)

</div>

## About the site

The site presents backend work in Go and the MERN stack across a few small pages:
home, about, work, projects, open source, writing, contact and a colophon with the site's changelog.

Every page is static HTML and reads fine without JavaScript. Collapsible sections
use the browser's own `<details>`. JavaScript adds the extras: a terminal
(backtick key), keyboard shortcuts (`?`) and a light and dark switch.

The site also serves a small static API at `/api/me.json` and `/api/projects.json`,
generated from the same data as the pages, plus `/humans.txt` and `/robots.txt`.

The isometric drawings are SVG generated in code.

## Featured work

| Project | Focus |
| --- | --- |
| [Keepalive](https://kalive.dev) | Uptime monitoring from three cities: Go services on AWS Lambda, a TypeScript API, PostgreSQL with TimescaleDB, Redis and React |
| [Mithril Tiles](https://github.com/amh1k/mithril-tiles) | Server-authoritative multiplayer game in Go with WebSockets, PostgreSQL and a Next.js frontend |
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

`npm run build` writes the static site to `out/`.

## Project structure

```text
app/                       Pages, the 404 page, API routes, metadata and styles
components/                Sidebar, footer, terminal, keyboard shortcuts and drawings
lib/portfolio-data.ts      Profile, work, project, writing and achievement content
lib/open-source.ts         Open source contributions, by project
lib/site.ts                Navigation, routes and footer proverbs
lib/isometric.tsx          Shapes used by the drawings
tokens.css                 Colours, fonts and widths
```

## Deployment

Pushing to `main` builds the site and deploys `out/` to GitHub Pages at
abdulmoizhussain.com.

---

<div align="center">

Designed and built by [Abdul Moiz Hussain](https://github.com/amh1k).

</div>
