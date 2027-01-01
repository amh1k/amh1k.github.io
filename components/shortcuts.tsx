"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { openTerminal, toast } from "@/lib/ui-events";
import { toggleTheme } from "@/lib/theme";

const jumps: Record<string, string> = {
  h: "/",
  a: "/about/",
  w: "/work/",
  p: "/projects/",
  o: "/open-source/",
  r: "/writing/",
  c: "/contact/",
};

const shortcuts: Array<[string, string]> = [
  ["`", "open the terminal"],
  ["?", "show this help"],
  ["g h", "go home"],
  ["g a", "go to about"],
  ["g w", "go to work"],
  ["g p", "go to projects"],
  ["g o", "go to open source"],
  ["g r", "go to writing"],
  ["g c", "go to contact"],
  ["l", "lights on or off"],
  ["esc", "close whatever is open"],
];

function typingInField(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

function shortcutsEnabled() {
  try {
    return localStorage.getItem("amh:keys") !== "off";
  } catch {
    return true;
  }
}

/** Opens any closed <details> that holds the element a #hash points at. */
function revealHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!target) return;
  for (let node: HTMLElement | null = target; node; node = node.parentElement) {
    if (node instanceof HTMLDetailsElement) node.open = true;
  }
  target.scrollIntoView();
}

export function Shortcuts() {
  const router = useRouter();
  const help = useRef<HTMLDialogElement>(null);
  const [messages, setMessages] = useState<Array<{ id: number; text: string }>>([]);
  const [keysOn, setKeysOn] = useState(true);

  const showHelp = useCallback(() => {
    const node = help.current;
    if (!node || node.open) return;
    setKeysOn(shortcutsEnabled());
    node.showModal();
  }, []);

  // Toasts
  useEffect(() => {
    let next = 0;
    const onToast = (event: Event) => {
      const id = next++;
      const text = (event as CustomEvent<string>).detail;
      setMessages((current) => [...current.slice(-2), { id, text }]);
      setTimeout(() => setMessages((current) => current.filter((m) => m.id !== id)), 4200);
    };
    window.addEventListener("amh:toast", onToast);
    return () => window.removeEventListener("amh:toast", onToast);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    let pendingG = false;

    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (typingInField(event.target)) return;
      if (document.querySelector("dialog[open]")) return;

      // Help always works, so shortcuts can be turned back on from it.
      if (event.key === "?") {
        event.preventDefault();
        showHelp();
        return;
      }
      if (!shortcutsEnabled()) return;

      const key = event.key.toLowerCase();
      if (pendingG) {
        pendingG = false;
        const href = jumps[key];
        if (href) {
          event.preventDefault();
          router.push(href);
        }
        return;
      }

      if (event.key === "`" || event.key === "~") {
        event.preventDefault();
        openTerminal();
      } else if (key === "g") {
        pendingG = true;
        window.setTimeout(() => (pendingG = false), 1200);
      } else if (key === "l") {
        toast(`lights: ${toggleTheme()}`);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, showHelp]);

  // #hash links into closed sections, and printing every section
  useEffect(() => {
    const onPrint = () => document.querySelectorAll("details").forEach((d) => (d.open = true));
    revealHash();
    window.addEventListener("hashchange", revealHash);
    window.addEventListener("beforeprint", onPrint);
    return () => {
      window.removeEventListener("hashchange", revealHash);
      window.removeEventListener("beforeprint", onPrint);
    };
  }, []);

  const toggleKeys = () => {
    const next = !keysOn;
    setKeysOn(next);
    try {
      localStorage.setItem("amh:keys", next ? "on" : "off");
    } catch {}
  };

  return (
    <>
      <div className="toasts" role="status" aria-live="polite">
        {messages.map((message) => (
          <p key={message.id}>{message.text}</p>
        ))}
      </div>
      <dialog ref={help} className="help" aria-labelledby="help-title">
        <h2 id="help-title">KEYS(1)</h2>
        <p className="comment">keyboard shortcuts for this site</p>
        <dl>
          {shortcuts.map(([key, what]) => (
            <div key={key}>
              <dt>
                <kbd>{key}</kbd>
              </dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
        <p className="help-actions">
          <button type="button" onClick={toggleKeys}>
            {keysOn ? "turn single-key shortcuts off" : "turn single-key shortcuts on"}
          </button>
          <button type="button" onClick={() => help.current?.close()}>
            close
          </button>
        </p>
      </dialog>
    </>
  );
}
