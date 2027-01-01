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

const layers: Array<{ label: string; draw: (iso: Isometric, layer: number) => ReactNode }> = [
  {
    label: "the page",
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
    label: "the API",
    draw: (iso, layer) => [
      request(iso, layer),
      iso.box(124, 24, 60, 60, 36),
      iso.box(24, 124, 60, 60, 36),
    ],
  },
  {
    label: "a queue",
    // A tray of jobs waiting their turn; the request is the one being picked up.
    draw: (iso, layer) => [
      iso.box(12, 72, 184, 64, 8),
      iso.box(24, 86, 36, 36, 20, "ink", 8),
      <g key="request" className="request-node" style={step(layer)}>
        {iso.box(86, 86, 36, 36, 20, "blue", 8)}
      </g>,
      iso.box(148, 86, 36, 36, 20, "ink", 8),
    ],
  },
  {
    label: "the database",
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
      viewBox="0 0 540 585"
      role="img"
      aria-label="A request passing down through four layers: the page, the API, a queue and the database"
    >
      {/* Bottom layer first, so each layer covers the one below it. */}
      {layers
        .map((layer, index) => {
          const originY = 8 + index * LAYER_GAP;
          const iso = createIsometric(originY);
          const target = originY + 78 - (index === 2 ? 28 : 0);
          return (
            <g key={layer.label}>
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
              <text x={384} y={originY + 84}>
                {layer.label}
              </text>
            </g>
          );
        })
        .reverse()}
    </svg>
  );
}
