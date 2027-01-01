import { projects } from "@/lib/portfolio-data";

export const dynamic = "force-static";

export function GET() {
  return Response.json(
    projects.map(({ name, stack, period, links, points }) => ({
      name,
      stack: stack.split(", "),
      period: period ?? null,
      links: Object.fromEntries(links.map((link) => [link.label, link.href])),
      points,
    })),
  );
}
