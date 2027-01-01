import { profile } from "@/lib/portfolio-data";

export const dynamic = "force-static";

export function GET() {
  const text = `/* TEAM */
Developer: ${profile.name}
Contact: ${profile.email}
From: ${profile.location}
GitHub: ${profile.github}

/* SITE */
Last update: ${new Date().toISOString().slice(0, 10)}
Standards: HTML, CSS, SVG
Components: Next.js (static export), React
Fonts: Tinos, Courier Prime
Hosting: GitHub Pages
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
