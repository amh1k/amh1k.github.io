"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { found, openTerminal, toast } from "@/lib/eggs";
import { profile, projects } from "@/lib/portfolio-data";
import { toggleTheme } from "@/lib/theme";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const jumps: Record<string, string> = {
  h: "/",
  a: "/about/",
  w: "/work/",
  p: "/projects/",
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
  ["g r", "go to writing"],
  ["g c", "go to contact"],
  ["l", "lights on or off"],
  ["esc", "close whatever is open"],
];

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function typingInField(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

function spawnGoroutines() {
  found("goroutines");
  if (reducedMotion()) {
    toast("go: started 8 goroutines. they finished before you noticed.");
    return;
  }
  const lane = document.createElement("div");
  lane.className = "goroutines";
  lane.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 8; i++) {
    const dot = document.createElement("span");
    dot.style.setProperty("--i", String(i));
    dot.style.setProperty("--speed", `${900 + Math.random() * 900}ms`);
    lane.append(dot);
  }
  document.body.append(lane);
  toast("go: started 8 goroutines");
  setTimeout(() => lane.remove(), 2200);
}

/** Opens any closed <details> that holds the element a #hash points at. */
function revealHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  let node: HTMLElement | null = target;
  while (node) {
    if (node instanceof HTMLDetailsElement) node.open = true;
    node = node.parentElement;
  }
  target.scrollIntoView();
}

export function Eggs() {
  const router = useRouter();
  const [messages, setMessages] = useState<Array<{ id: number; text: string }>>([]);
  const help = useRef<HTMLDialogElement>(null);
  const [keysOn, setKeysOn] = useState(true);

  const showHelp = useCallback(() => {
    const node = help.current;
    if (!node || node.open) return;
    try {
      setKeysOn(localStorage.getItem("amh:keys") !== "off");
    } catch {}
    node.showModal();
    found("help");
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

  // Keyboard: shortcuts, the Konami code and typed words
  useEffect(() => {
    let konami = 0;
    let buffer = "";
    let bufferTimer = 0;
    let pendingG = false;

    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (typingInField(event.target)) return;
      if (document.querySelector("dialog[open]")) return;

      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;

      konami = key === KONAMI[konami] ? konami + 1 : key === KONAMI[0] ? 1 : 0;
      if (konami === KONAMI.length) {
        konami = 0;
        const on = document.documentElement.classList.toggle("debug");
        toast(on ? "DEBUG=1. every box on the page is outlined." : "DEBUG=0");
        found("konami");
        return;
      }

      if (event.key.length === 1) {
        buffer = (buffer + key).slice(-12);
        clearTimeout(bufferTimer);
        bufferTimer = window.setTimeout(() => (buffer = ""), 1500);
        if (buffer.endsWith("coffee")) {
          buffer = "";
          router.push("/teapot/");
          return;
        }
        if (buffer.endsWith("npm")) {
          buffer = "";
          toast("npm: up to date, audited 0 packages in 0s. this page ships no node_modules.");
          found("npm");
          return;
        }
        if (buffer.endsWith("go")) {
          buffer = "";
          pendingG = false;
          spawnGoroutines();
          return;
        }
      }

      // Help always works, so shortcuts can be turned back on from it.
      if (event.key === "?") {
        event.preventDefault();
        showHelp();
        return;
      }

      let shortcutsOn = true;
      try {
        shortcutsOn = localStorage.getItem("amh:keys") !== "off";
      } catch {}
      if (!shortcutsOn) return;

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

  // Console greeting, tab title, printing and #hash links into closed sections
  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    if (!w.__amhGreeted) {
      w.__amhGreeted = true;
      console.log(
        "%cabdulmoizhussain.me%c\nhello, fellow console reader.\ntry help()",
        "font: italic 20px Tinos, Times, serif; color: #5b2ab8",
        "font: 13px monospace",
      );
    }
    const call = (text: string) => {
      found("console");
      return text;
    };
    w.help = () =>
      call("commands: help(), projects(), hire(). there is also a terminal on the page: press `");
    w.projects = () => {
      console.table(projects.map(({ name, stack, period }) => ({ name, stack, period: period ?? "" })));
      return call(`${projects.length} projects`);
    };
    w.hire = () => {
      window.location.href = `mailto:${profile.email}?subject=Hello%20from%20your%20console`;
      return call("opening your mail client");
    };

    let savedTitle = "";
    const onVisibility = () => {
      if (document.hidden) {
        savedTitle = document.title;
        document.title = "[idle] connection kept alive…";
      } else if (savedTitle) {
        document.title = savedTitle;
        savedTitle = "";
        found("idle");
      }
    };
    const onPrint = () => {
      // Print every section, not just the open ones.
      document.querySelectorAll("details").forEach((d) => (d.open = true));
      found("print");
    };

    revealHash();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("beforeprint", onPrint);
    window.addEventListener("hashchange", revealHash);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("beforeprint", onPrint);
      window.removeEventListener("hashchange", revealHash);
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
        <p>
          There are a few easter eggs hidden around here. The terminal command <code>eggs</code> keeps
          score.
        </p>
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
