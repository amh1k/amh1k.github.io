"use client";

import { useEffect, useRef, useState } from "react";
import type { MergeRequest } from "@/lib/merge-requests";

const CENTER = 200;
const HALF_WIDTH = 180;
const HALF_DEPTH = 78;
const DEFAULT_CAPTION =
  "Each slab is a GitLab Runner merge request. Solid is merged, outlined is open.";

type Props = { merged: MergeRequest[]; open: MergeRequest[] };

export function MergeStack({ merged, open }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [caption, setCaption] = useState(DEFAULT_CAPTION);

  // Tighten the spacing once the stack gets long, so it still fits beside the list.
  const scale = Math.min(1, 20 / Math.max(1, merged.length + open.length));
  const mergedStep = 18 * scale;
  const openStep = 27 * scale;
  const openTop = HALF_DEPTH + 2;
  const mergedTop = openTop + open.length * openStep + (open.length ? 21 : 0);
  const height = Math.ceil(mergedTop + merged.length * mergedStep + HALF_DEPTH + 2);

  // Newest on top within each group. Drawn bottom up so upper slabs cover lower ones.
  const slabs = [
    ...open.map((item, index) => ({
      item,
      y: openTop + index * openStep,
      thickness: 8 * scale,
      isMerged: false,
    })),
    ...merged.map((item, index) => ({
      item,
      y: mergedTop + index * mergedStep,
      thickness: 16 * scale,
      isMerged: true,
    })),
  ].reverse();

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        svg.querySelectorAll("a").forEach((slab, index) => {
          slab.animate(
            [
              { transform: "translateY(-36px)", opacity: 0 },
              { transform: "none", opacity: 1 },
            ],
            { duration: 380, delay: index * 35, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)", fill: "backwards" },
          );
        });
      },
      { threshold: 0.15 },
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="merge-stack">
      <svg
        ref={svgRef}
        viewBox={`0 0 400 ${height}`}
        role="group"
        aria-label={`One slab per GitLab Runner merge request: ${merged.length} merged, ${open.length} open`}
      >
        {slabs.map(({ item, y, thickness, isMerged }) => {
          const name = `!${item.id} ${item.summary}`;
          const front = y + HALF_DEPTH;
          const left = CENTER - HALF_WIDTH;
          const right = CENTER + HALF_WIDTH;
          return (
            <a
              key={item.id}
              href={item.url}
              aria-label={`${name} (${isMerged ? "merged" : "open"})`}
              className={isMerged ? "iso-blue" : "iso-ink"}
              onMouseEnter={() => setCaption(name)}
              onMouseLeave={() => setCaption(DEFAULT_CAPTION)}
              onFocus={() => setCaption(name)}
              onBlur={() => setCaption(DEFAULT_CAPTION)}
            >
              <path d={`M${left} ${y}L${CENTER} ${front}V${front + thickness}L${left} ${y + thickness}Z`} />
              <path d={`M${right} ${y}L${CENTER} ${front}V${front + thickness}L${right} ${y + thickness}Z`} />
              <path
                className="slab-top"
                d={`M${CENTER} ${y - HALF_DEPTH}L${right} ${y}L${CENTER} ${front}L${left} ${y}Z`}
              />
            </a>
          );
        })}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
