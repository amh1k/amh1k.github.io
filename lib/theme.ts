"use client";

export function toggleTheme() {
  const root = document.documentElement;
  const dark =
    root.dataset.theme === "dark" ||
    (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  const next = dark ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("amh:theme", next);
  } catch {
    // Without storage the choice lasts until the page is reloaded.
  }
  return next;
}
