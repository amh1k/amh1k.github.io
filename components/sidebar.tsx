"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { openTerminal } from "@/lib/ui-events";
import { profile } from "@/lib/portfolio-data";
import { navItems } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";

const normalize = (path: string) => (path.endsWith("/") ? path : `${path}/`);

export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 120 92" aria-hidden="true">
      <path d="M8 58L60 82L112 58L60 34Z" />
      <path d="M8 40L60 64L112 40L60 16Z" />
      <path className="logo-request" d="M36 31L60 42L84 31L60 20Z" />
    </svg>
  );
}

export function Sidebar() {
  const pathname = normalize(usePathname() ?? "/");
  return (
    <nav className="sidebar" aria-label="Site">
      <header>
        <Link href="/" className="logo-link" aria-label="Home">
          <Logo />
        </Link>
        <p className="sidebar-name">{profile.name}</p>
        <p className="sidebar-tagline">{profile.tagline}</p>
      </header>
      <ul className="nav-buttons">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          </li>
        ))}
        <li>
          <a href={profile.resume}>
            resume <small>[pdf]</small>
          </a>
        </li>
      </ul>
      <footer className="sidebar-footer">
        <p className="js-only">
          <button type="button" onClick={openTerminal}>
            &gt;_ terminal
          </button>
        </p>
        <p className="js-only">
          <button type="button" onClick={toggleTheme}>
            lights
          </button>
        </p>
        <p>Made in Karachi.</p>
      </footer>
    </nav>
  );
}
