import type { ReactNode } from "react";
import { createIsometric } from "@/lib/isometric";

const iso = createIsometric(50);
const { box, cylinder, flat, line } = iso;

const players = [0, 1, 2, 3, 4].map((index) => {
  const angle = index * Math.PI * 0.4 + Math.PI * 1.25;
  return {
    x: Math.round(104 + 74 * Math.cos(angle)),
    y: Math.round(104 + 74 * Math.sin(angle)),
  };
});

// Frankfurt, Virginia and Singapore, drawn back to front.
const cities = [
  { x: 14, y: 14 },
  { x: 14, y: 112 },
  { x: 112, y: 14 },
];

const drawings = {
  mithril: {
    label: "Five players connected to one game room",
    shapes: [
      ...players.map(({ x, y }) => line(104, 104, x, y)),
      ...[
        ...players.map(({ x, y }) => ({ depth: x + y, shape: box(x - 13, y - 13, 26, 26, 22) })),
        { depth: 208, shape: box(80, 80, 48, 48, 12, "blue") },
      ]
        .sort((a, b) => a.depth - b.depth)
        .map(({ shape }) => shape),
    ],
  },
  uptime: {
    label: "Three cities check one site at the same time and vote on whether it is down",
    shapes: [
      ...cities.map(({ x, y }) => line(x + 15, y + 15, 152, 152)),
      ...cities.map(({ x, y }) => box(x, y, 30, 30, 24)),
      box(130, 130, 44, 44, 40, "blue"),
    ],
  },
  scadrial: {
    label: "A request passing an authorization gate to reach a database",
    shapes: [
      line(54, 104, 172, 104),
      cylinder(50, 104, 30, 40),
      box(112, 16, 12, 66, 46),
      box(112, 126, 12, 66, 46),
      box(160, 92, 24, 24, 16, "blue"),
    ],
  },
  durin: {
    label: "Source code, a compiler, bytecode and a virtual machine",
    shapes: [
      line(44, 104, 180, 104),
      flat(4, 78, 40, 52),
      ...[88, 98, 108, 118].map((y, index) => line(11, y, index % 2 ? 28 : 38, y)),
      box(56, 86, 36, 36, 34),
      box(112, 95, 18, 18, 14, "blue"),
      box(164, 86, 36, 36, 14),
    ],
  },
  algorithms: {
    label: "One problem split into two, then four parts",
    shapes: [1, 2, 4].flatMap((count, row) => {
      const width = (172 - (count - 1) * 16) / count;
      return Array.from({ length: count }, (_, index) =>
        box(
          18 + index * (width + 16),
          22 + row * 62,
          width,
          34,
          10,
          row === 2 && index === 3 ? "blue" : "ink",
        ),
      );
    }),
  },
  benchmark: {
    label: "One benchmark job connected to three databases",
    shapes: [
      ...[40, 104, 168].map((y) => line(56, 104, 154, y)),
      box(32, 82, 44, 44, 30, "blue"),
      ...[40, 104, 168].map((y) => cylinder(154, y, 23, 34)),
    ],
  },
} satisfies Record<string, { label: string; shapes: ReactNode[] }>;

export type DrawingName = keyof typeof drawings;

export function WorkDrawing({ name }: { name: DrawingName }) {
  const { label, shapes } = drawings[name];
  return (
    <svg className="work-drawing" viewBox="0 24 364 194" role="img" aria-label={label}>
      {iso.plate()}
      {shapes}
    </svg>
  );
}

export const drawingLabel = (name: DrawingName) => drawings[name].label;
