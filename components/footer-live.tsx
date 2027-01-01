"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { proverbs } from "@/lib/site";

type Live = {
  proverb: (typeof proverbs)[number];
  log: string;
  weight: string;
  visits: number | null;
};

const pad = (n: number) => String(n).padStart(2, "0");

function logTime(date: Date) {
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function measure(pathname: string): Omit<Live, "proverb" | "visits"> {
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  const resources = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
  const entries = [nav, ...resources].filter(Boolean) as PerformanceResourceTiming[];
  const bytes = entries.reduce((sum, entry) => sum + (entry.transferSize || 0), 0);
  const decoded = entries.reduce((sum, entry) => sum + (entry.decodedBodySize || 0), 0);
  const rendered = nav ? Math.round(nav.domContentLoadedEventEnd || performance.now()) : null;
  const ttfb = nav ? Math.round(nav.responseStart - nav.requestStart) : null;

  const kb = (n: number) => `${(n / 1024).toFixed(1)} KB`;
  const weight =
    bytes > 0
      ? `This page moved ${kb(bytes)} over the wire (${kb(decoded)} unpacked)`
      : `This page came from your cache (${kb(decoded)} unpacked)`;

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const referrer = document.referrer ? new URL(document.referrer).host : "-";
  const log = [
    logTime(new Date()),
    `GET ${pathname}`,
    document.documentElement.dataset.status ?? "200",
    `lang=${navigator.language}`,
    `tz=${timezone}`,
    `vp=${innerWidth}x${innerHeight}`,
    `ref=${referrer}`,
    ttfb !== null ? `ttfb=${Math.max(ttfb, 0)}ms` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return {
    log,
    weight: rendered !== null ? `${weight}, ready in ${rendered} ms.` : `${weight}.`,
  };
}

function countVisit() {
  try {
    const next = Number(localStorage.getItem("amh:visits") ?? "0") + 1;
    localStorage.setItem("amh:visits", String(next));
    return next;
  } catch {
    return null;
  }
}

export function FooterLive() {
  const pathname = usePathname() ?? "/";
  const [live, setLive] = useState<Live | null>(null);

  useEffect(() => {
    // Wait a frame so the navigation timing entry is complete.
    const id = requestAnimationFrame(() => {
      setLive((previous) => ({
        proverb: previous?.proverb ?? proverbs[Math.floor(Math.random() * proverbs.length)],
        visits: countVisit(),
        ...measure(pathname),
      }));
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  if (!live) {
    return (
      <p className="proverb">
        <span className="comment">{proverbs[0].text}</span> ~ {proverbs[0].by}
      </p>
    );
  }

  return (
    <>
      <p className="proverb">
        <span className="comment">{live.proverb.text}</span> ~ {live.proverb.by}
      </p>
      <p className="weight">
        {live.weight}
        {live.visits !== null ? (
          <>
            {" "}
            You have loaded {live.visits === 1 ? "a page here once" : `pages here ${live.visits} times`}.{" "}
            <span className="comment">counted by your browser, I can’t see it</span>
          </>
        ) : null}
      </p>
      <details className="request-log">
        <summary>request log</summary>
        <pre>
          <code>{live.log}</code>
        </pre>
        <p className="comment">built in your browser from what it already knows. nothing was sent anywhere.</p>
      </details>
    </>
  );
}
