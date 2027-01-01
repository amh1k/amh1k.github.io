"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { found } from "@/lib/eggs";
import { routes } from "@/lib/site";
import type { EggId } from "@/lib/site";

function distance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const current = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = current;
    }
  }
  return row[b.length];
}

type Props = { status: number; reason: string; egg: EggId; children?: React.ReactNode };

/** A page that introduces itself the way a server would. */
export function HttpResponse({ status, reason, egg, children }: Props) {
  const [request, setRequest] = useState<{ path: string; date: string; guess?: (typeof routes)[number] }>();

  useEffect(() => {
    document.documentElement.dataset.status = String(status);
    const path = location.pathname;
    const word = path.replace(/\//g, "").toLowerCase();
    const guess = [...routes]
      .filter((route) => route.label !== "teapot")
      .sort((a, b) => distance(word, a.label) - distance(word, b.label))[0];
    // The path and time only exist in the browser, so they are filled in after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRequest({
      path,
      date: new Date().toUTCString(),
      guess: status === 404 && word && distance(word, guess.label) <= 3 ? guess : undefined,
    });
    found(egg);
    return () => {
      delete document.documentElement.dataset.status;
    };
  }, [status, egg]);

  return (
    <>
      <pre className="http">
        <code>
          {`HTTP/1.1 ${status} ${reason}\nContent-Type: text/html; charset=utf-8\n`}
          {request ? `Date: ${request.date}\nX-Request-Path: ${request.path}\n` : ""}
        </code>
      </pre>
      <h1>
        {status} {reason}
      </h1>
      {children}
      {request?.guess ? (
        <p>
          Did you mean <Link href={request.guess.href}>{request.guess.href}</Link>?
        </p>
      ) : null}
      <p>
        <Link href="/">Go home</Link>, or open the terminal with the backtick key and type <code>ls</code>.
      </p>
    </>
  );
}
