import type { CSSProperties, ReactNode } from "react";
import { createIsometric } from "@/lib/isometric";

type Isometric = ReturnType<typeof createIsometric>;

const LAYER_GAP = 135;
const step = (index: number) => ({ "--step": index }) as CSSProperties;

const request = (iso: Isometric, layer: number) => (
  <g key="request" className="request-node" style={step(layer)}>
    {iso.flat(90, 90, 28, 28, "blue")}
  </g>
);

const layers: Array<{ labels: string[]; draw: (iso: Isometric, layer: number) => ReactNode }> = [
  {
    labels: ["React", "Next.js"],
    draw: (iso, layer) => [
      iso.flat(14, 14, 180, 24),
      iso.flat(14, 50, 44, 144),
      iso.flat(70, 50, 124, 28),
      iso.flat(70, 130, 56, 64),
      iso.flat(138, 130, 56, 64),
      request(iso, layer),
    ],
  },
  {
    labels: ["Go", "Node.js"],
    draw: (iso, layer) => [
      request(iso, layer),
      iso.box(124, 24, 60, 60, 36),
      iso.box(24, 124, 60, 60, 36),
    ],
  },
  {
    labels: ["Redis", "BullMQ"],
    draw: (iso, layer) =>
      [12, 51, 90, 129, 168].map((x) =>
        x === 90 ? (
          <g key="request" className="request-node" style={step(layer)}>
            {iso.box(x, 90, 28, 28, 14, "blue")}
          </g>
        ) : (
          iso.box(x, 90, 28, 28, 14)
        ),
      ),
  },
  {
    labels: ["PostgreSQL", "MongoDB"],
    draw: (iso, layer) => [
      request(iso, layer),
      iso.cylinder(154, 54, 32, 40),
      iso.cylinder(54, 154, 32, 40),
    ],
  },
];

export function HeroLayers() {
  return (
    <svg
      className="hero-layers"
      viewBox="0 0 500 585"
      role="img"
      aria-label="A request passing down through four layers: React and Next.js, then Go and Node.js, then Redis and BullMQ, then PostgreSQL and MongoDB"
    >
      {/* Bottom layer first, so each layer covers the one below it. */}
      {layers
        .map((layer, index) => {
          const originY = 8 + index * LAYER_GAP;
          const iso = createIsometric(originY);
          const target = originY + 78 - (index === 2 ? 14 : 0);
          return (
            <g key={layer.labels[0]}>
              {iso.plate()}
              {layer.draw(iso, index)}
              {index > 0 ? (
                <path
                  className="request-line"
                  style={step(index)}
                  pathLength={1}
                  d={`M182 ${originY - 40}V${target}`}
                />
              ) : null}
              {layer.labels.map((label, row) => (
                <text
                  key={label}
                  x={384}
                  y={originY + 84 + (row - (layer.labels.length - 1) / 2) * 23}
                >
                  {label}
                </text>
              ))}
            </g>
          );
        })
        .reverse()}
    </svg>
  );
}
