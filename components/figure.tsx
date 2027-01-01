import type { ReactNode } from "react";

export function Figure({ number, caption, children }: { number: number; caption: string; children: ReactNode }) {
  return (
    <figure className="plate">
      {children}
      <figcaption>
        <span className="fig-number">Fig. {number}.</span> {caption}
      </figcaption>
    </figure>
  );
}
