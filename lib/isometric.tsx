import type { ReactNode } from "react";

// Isometric shapes on a 208 x 208 plate. Callers draw back to front, because
// each shape is filled and covers whatever was drawn before it.
export const PLATE = 208;
const ORIGIN_X = 182;

type Tone = "ink" | "blue";

export function createIsometric(originY: number) {
  const project = (x: number, y: number, z = 0): [number, number] => [
    Number((ORIGIN_X + (x - y) * 0.866).toFixed(1)),
    Number((originY + (x + y) * 0.375 - z).toFixed(1)),
  ];

  const face = (points: Array<[number, number]>) =>
    `M${points.map((point) => point.join(" ")).join("L")}Z`;

  const box = (
    x: number,
    y: number,
    width: number,
    depth: number,
    height: number,
    tone: Tone = "ink",
    z = 0,
  ): ReactNode => {
    const right = x + width;
    const front = y + depth;
    const top = z + height;
    return (
      <g key={`box-${x}-${y}-${z}`} className={`iso-${tone}`}>
        <path d={face([project(x, front, top), project(right, front, top), project(right, front, z), project(x, front, z)])} />
        <path d={face([project(right, y, top), project(right, front, top), project(right, front, z), project(right, y, z)])} />
        <path d={face([project(x, y, top), project(right, y, top), project(right, front, top), project(x, front, top)])} />
      </g>
    );
  };

  const cylinder = (x: number, y: number, radius: number, height: number): ReactNode => {
    const [cx, cy] = project(x, y);
    const rx = Number((radius * 1.225).toFixed(1));
    const ry = Number((radius * 0.53).toFixed(1));
    const arc = (offset: number) =>
      `M${cx - rx} ${cy - offset}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy - offset}`;
    return (
      <g key={`cylinder-${x}-${y}`} className="iso-ink">
        <path d={`M${cx - rx} ${cy - height}V${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy - height}`} />
        <path d={arc(height / 3)} />
        <path d={arc((2 * height) / 3)} />
        <ellipse cx={cx} cy={cy - height} rx={rx} ry={ry} />
      </g>
    );
  };

  const flat = (x: number, y: number, width: number, depth: number, tone: Tone = "ink"): ReactNode => (
    <path
      key={`flat-${x}-${y}`}
      className={`iso-${tone}`}
      d={face([project(x, y), project(x + width, y), project(x + width, y + depth), project(x, y + depth)])}
    />
  );

  const line = (x1: number, y1: number, x2: number, y2: number): ReactNode => (
    <path
      key={`line-${x1}-${y1}-${x2}-${y2}`}
      className="iso-ink"
      d={`M${project(x1, y1).join(" ")}L${project(x2, y2).join(" ")}`}
    />
  );

  const plate = () => box(0, 0, PLATE, PLATE, 8, "ink", -8);

  return { box, cylinder, flat, line, plate };
}
