"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, type MouseEvent } from "react";
import { found, openTerminal, toast } from "@/lib/eggs";
import { profile } from "@/lib/portfolio-data";
import { navItems } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";

const normalize = (path: string) => (path.endsWith("/") ? path : `${path}/`);

// A token bucket, the same shape as the rate limiter in front of most APIs:
// five tokens, one more every second.
const CAPACITY = 5;
const REFILL_PER_MS = 1 / 1000;

function useRateLimiter() {
  const bucket = useRef({ tokens: CAPACITY, last: 0 });
  return () => {
    const now = performance.now();
    const state = bucket.current;
    state.tokens = Math.min(CAPACITY, state.tokens + (now - state.last) * REFILL_PER_MS);
    state.last = now;
    if (state.tokens < 1) return Math.ceil((1 - state.tokens) / REFILL_PER_MS / 1000);
    state.tokens -= 1;
    return 0;
  };
}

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
  const take = useRateLimiter();

  const onLogoClick = (event: MouseEvent) => {
    const retryAfter = take();
    if (retryAfter === 0) return;
    event.preventDefault();
    toast(`429 Too Many Requests. Retry-After: ${retryAfter}`);
    found("ratelimit");
  };

  return (
    <nav className="sidebar" aria-label="Site">
      <header>
        <Link href="/" className="logo-link" onClick={onLogoClick} aria-label="Home">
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
