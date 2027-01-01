"use client";

export function toast(message: string) {
  window.dispatchEvent(new CustomEvent("amh:toast", { detail: message }));
}

export function openTerminal() {
  window.dispatchEvent(new CustomEvent("amh:terminal"));
}
