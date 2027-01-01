import Link from "next/link";
import { FooterLive } from "@/components/footer-live";
import { profile } from "@/lib/portfolio-data";

// Pages are rendered once, at build time, so this is when the site was last deployed.
const lastModified = new Date().toUTCString();

const badges = [
  ["no", "cookies"],
  ["no", "trackers"],
  ["JS", "optional"],
  ["static", "HTML"],
  ["any", "browser"],
  ["curl", "friendly"],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <hr />
      <FooterLive />
      <p className="footer-links">
        <span>Last-Modified: {lastModified}</span>
        <span>
          <Link href="/colophon/">colophon</Link> | <a href={profile.source}>source</a> |{" "}
          <a href="/api/me.json">/api/me.json</a>
          <span className="js-only"> | press ? for help</span>
        </span>
      </p>
      <ul className="badges" aria-label="About this site">
        {badges.map(([top, bottom]) => (
          <li key={bottom + top}>
            <span>
              <span>{top}</span> {bottom}
            </span>
          </li>
        ))}
      </ul>
    </footer>
  );
}
