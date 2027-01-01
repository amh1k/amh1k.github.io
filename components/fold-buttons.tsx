"use client";

/** The man-page way to open or close every section on a page. */
export function FoldButtons({ scope }: { scope: string }) {
  const setAll = (open: boolean) =>
    document.querySelectorAll<HTMLDetailsElement>(`${scope} details`).forEach((d) => (d.open = open));
  return (
    <p className="fold-buttons js-only">
      <button type="button" onClick={() => setAll(false)}>
        --quiet
      </button>{" "}
      <button type="button" onClick={() => setAll(true)}>
        --verbose
      </button>
    </p>
  );
}
