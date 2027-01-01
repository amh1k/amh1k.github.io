import type { Link } from "@/lib/portfolio-data";

export function LinkList({ links }: { links: Link[] }) {
  return (
    <span className="link-list">
      {links.map((link) => (
        <span key={link.href}>
          [<a href={link.href}>{link.label}</a>]
        </span>
      ))}
    </span>
  );
}
