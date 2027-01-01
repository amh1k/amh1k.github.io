"use client";

import { eggs, type EggId } from "@/lib/site";

const KEY = "amh:eggs";

export function foundEggs(): EggId[] {
  try {
    const stored = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(stored) ? stored.filter((id) => eggs.some((egg) => egg.id === id)) : [];
  } catch {
    return [];
  }
}

/** Record an easter egg and tell the visitor, once. */
export function found(id: EggId) {
  const current = foundEggs();
  if (current.includes(id)) return;
  const next = [...current, id];
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be disabled. The egg still works, it just is not remembered.
  }
  toast(`easter egg ${next.length}/${eggs.length} found. run \`eggs\` in the terminal.`);
}

export function toast(message: string) {
  window.dispatchEvent(new CustomEvent("amh:toast", { detail: message }));
}

export function openTerminal() {
  window.dispatchEvent(new CustomEvent("amh:terminal"));
}
