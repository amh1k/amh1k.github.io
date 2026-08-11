"use client";

import { useEffect, useRef, useState } from "react";

type DotShape = {
  text: string;
  label: string;
};

const WIDTH = 520;
const HEIGHT = 220;
const STEP = 5;
const HOLD_MS = 2400;
const MORPH_MS = 850;

const shapes: DotShape[] = [
  { text: "OSS", label: "open-source" },
  { text: "{API}", label: "backend-systems" },
  { text: "AMH", label: "full-stack" },
];

const easeInOutCubic = (value: number) =>
  value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;

function sampleText(text: string) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext("2d");
  if (!context) return [];

  context.font = '700 104px "JetBrains Mono", monospace';
  const measured = context.measureText(text).width;
  const size = Math.min(104 * ((WIDTH * 0.82) / measured), HEIGHT * 0.48);
  context.font = `700 ${size}px "JetBrains Mono", monospace`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#fff";
  context.fillText(text, WIDTH / 2, HEIGHT / 2);

  const pixels = context.getImageData(0, 0, WIDTH, HEIGHT).data;
  const points: Array<[number, number]> = [];
  for (let y = 0; y < HEIGHT; y += STEP) {
    for (let x = 0; x < WIDTH; x += STEP) {
      if (pixels[(y * WIDTH + x) * 4 + 3] > 128) points.push([x, y]);
    }
  }
  return points;
}

export function DotMorph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(false);
  const [activeShape, setActiveShape] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animationFrame = 0;
    let disposed = false;

    const start = async () => {
      await document.fonts.ready.catch(() => undefined);
      if (disposed) return;

      const pointSets = shapes.map((shape) => sampleText(shape.text));
      if (pointSets.some((points) => points.length === 0)) return;

      const context = canvas.getContext("2d");
      if (!context) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = WIDTH * dpr;
      canvas.height = HEIGHT * dpr;
      context.scale(dpr, dpr);

      const pointCount = Math.max(...pointSets.map((points) => points.length));
      const targets = pointSets.map((points) =>
        Array.from({ length: pointCount }, (_, index) => points[index % points.length]),
      );
      const phases = Array.from(
        { length: pointCount },
        (_, index) => (index * 2.399963229728653) % (Math.PI * 2),
      );
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let currentIndex = 0;
      let from = targets[0];
      let to = targets[0];
      let morphStarted = performance.now() - MORPH_MS;
      let nextSwitch = performance.now() + HOLD_MS;
      let previousFrame = performance.now();

      const draw = (now: number) => {
        const frameDelta = now - previousFrame;
        previousFrame = now;

        if (pausedRef.current) {
          morphStarted += frameDelta;
          nextSwitch += frameDelta;
        } else if (!reduceMotion && now >= nextSwitch) {
          currentIndex = (currentIndex + 1) % targets.length;
          from = to;
          to = targets[currentIndex];
          morphStarted = now;
          nextSwitch = now + MORPH_MS + HOLD_MS;
          setActiveShape(currentIndex);
        }

        const progress = reduceMotion
          ? 1
          : easeInOutCubic(Math.min(1, (now - morphStarted) / MORPH_MS));
        const color = getComputedStyle(canvas)
          .getPropertyValue("--color-accent")
          .trim() || "#3ee08f";

        context.clearRect(0, 0, WIDTH, HEIGHT);
        context.fillStyle = color;

        for (let index = 0; index < pointCount; index += 1) {
          const [fromX, fromY] = from[index];
          const [toX, toY] = to[index];
          const shimmer = reduceMotion ? 0 : Math.sin(now / 900 + phases[index]) * 0.65;
          const x = fromX + (toX - fromX) * progress + shimmer;
          const y = fromY + (toY - fromY) * progress + shimmer * 0.55;

          context.globalAlpha = reduceMotion
            ? 0.88
            : 0.48 + 0.42 * Math.sin(now / 1300 + phases[index]) ** 2;
          context.beginPath();
          context.arc(x, y, 1.45, 0, Math.PI * 2);
          context.fill();
        }

        context.globalAlpha = 1;
        if (!reduceMotion) animationFrame = requestAnimationFrame(draw);
      };

      draw(performance.now());
    };

    void start();
    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div
      className="dot-morph"
      aria-label="Animated focus areas: open source, backend systems, and full-stack engineering"
      onMouseEnter={() => { pausedRef.current = true; }}
      onMouseLeave={() => { pausedRef.current = false; }}
      onFocusCapture={() => { pausedRef.current = true; }}
      onBlurCapture={() => { pausedRef.current = false; }}
    >
      <canvas ref={canvasRef} aria-hidden="true" />
      <p>
        <span>$ git checkout</span>
        <strong key={activeShape}>{shapes[activeShape].label}</strong>
      </p>
    </div>
  );
}
