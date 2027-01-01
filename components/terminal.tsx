"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { found, foundEggs } from "@/lib/eggs";
import { education, profile, projects, work } from "@/lib/portfolio-data";
import { eggs, routes } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";

type Line = { kind: "in" | "out" | "err"; text: string };

const PROMPT = "guest@abdulmoizhussain.me:~$";
const loadedAt = typeof performance !== "undefined" ? performance.timeOrigin : 0;

const files = ["about.txt", "work.txt", "projects.txt", "resume.pdf", "api/me.json", "api/projects.json"];

const commands: Record<string, string> = {
  help: "list commands",
  ls: "list pages and files",
  "cd <page>": "go to a page, e.g. cd projects",
  "cat <file>": "print a file, e.g. cat about.txt",
  "curl <path>": "call this site’s API, e.g. curl /api/projects.json",
  whoami: "who you are",
  uptime: "how long this tab has been open",
  date: "the time where you are",
  history: "what you typed",
  eggs: "easter eggs found so far",
  mail: "write me an email",
  resume: "open my resume",
  lights: "switch light and dark",
  clear: "clear the screen",
  exit: "close the terminal",
};

function aboutText() {
  return [
    `${profile.name}`,
    `${profile.headline}`,
    "",
    "I build APIs, real-time systems and background workers, and the React",
    "interfaces that use them.",
    "",
    `${education.school}. ${education.degree}. ${education.period}.`,
    `${profile.location}. ${profile.email}`,
  ].join("\n");
}

function workText() {
  return work
    .map((role) =>
      [`${role.organization}, ${role.period}`, `  ${role.title}`, ...role.points.map((p) => `  - ${p}`)].join(
        "\n",
      ),
    )
    .join("\n\n");
}

function projectsText() {
  return projects.map((p) => `${p.name.padEnd(40)} ${p.stack}`).join("\n");
}

function duration(ms: number) {
  const s = Math.floor(ms / 1000);
  const parts = [Math.floor(s / 3600) && `${Math.floor(s / 3600)}h`, Math.floor((s % 3600) / 60) && `${Math.floor((s % 3600) / 60)}m`, `${s % 60}s`];
  return parts.filter(Boolean).join(" ");
}

type Shell = {
  print: (text: string, kind?: Line["kind"]) => void;
  clear: () => void;
  close: () => void;
  navigate: (href: string) => void;
  remember: (line: string) => void;
  typed: string[];
};

async function execute(raw: string, shell: Shell): Promise<void> {
  const { print } = shell;
  const run = (line: string) => execute(line, shell);
  const line = raw.trim();
  print(`${PROMPT} ${line}`, "in");
  if (!line) return;
  shell.remember(line);
  const [name, ...args] = line.split(/\s+/);
  const arg = args.join(" ");

  switch (name) {
    case "help":
      print(Object.entries(commands).map(([c, d]) => `${c.padEnd(14)} ${d}`).join("\n"));
      return;
    case "ls":
      print([...routes.map((r) => `${r.label}/`), ...files].join("  "));
      return;
    case "cd":
    case "open": {
      const target = arg.replace(/^[~./]+/, "").replace(/\/$/, "") || "home";
      const route = routes.find((r) => r.label === target);
      if (!route) return print(`cd: ${arg}: no such page. try ls`, "err");
      print(`GET ${route.href} 200`);
      shell.navigate(route.href);
      return;
    }
    case "cat": {
      const file = arg.replace(/^\.?\//, "");
      if (file === "about.txt") return print(aboutText());
      if (file === "work.txt") return print(workText());
      if (file === "projects.txt") return print(projectsText());
      if (file === "resume.pdf") return print("cat: resume.pdf: binary file. try `resume` instead", "err");
      if (file.startsWith("api/")) return run(`curl /${file}`);
      return print(`cat: ${arg || "(nothing)"}: no such file`, "err");
    }
    case "curl": {
      const path = args.find((a) => !a.startsWith("-")) ?? "";
      const url = path.startsWith("/") ? path : `/${path}`;
      if (!url.startsWith("/api/")) return print("curl: try /api/me.json or /api/projects.json", "err");
      try {
        const response = await fetch(url);
        if (!response.ok) return print(`curl: (22) The requested URL returned error: ${response.status}`, "err");
        print(JSON.stringify(await response.json(), null, 2));
        found("curl");
      } catch {
        print("curl: (7) Failed to connect", "err");
      }
      return;
    }
    case "whoami":
      print("guest. the person who built this is Abdul Moiz Hussain. try `cat about.txt`.");
      return;
    case "uptime":
      print(`up ${duration(Date.now() - loadedAt)}, 1 user, load average: 0.00, 0.00, 0.00`);
      return;
    case "date":
      print(new Date().toString());
      return;
    case "history":
      print([...shell.typed, line].map((t, i) => `${String(i + 1).padStart(4)}  ${t}`).join("\n"));
      return;
    case "eggs": {
      const done = foundEggs();
      print(
        [
          `${done.length} of ${eggs.length} found.`,
          ...eggs.map((egg) => `  [${done.includes(egg.id) ? "x" : " "}] ${done.includes(egg.id) ? egg.id : egg.hint}`),
        ].join("\n"),
      );
      return;
    }
    case "mail":
    case "hire":
      print(`opening mailto:${profile.email}`);
      window.location.href = `mailto:${profile.email}`;
      return;
    case "resume":
      print(`opening ${profile.resume}`);
      window.open(profile.resume, "_blank", "noopener");
      return;
    case "lights":
      print(`lights: ${toggleTheme()}`);
      return;
    case "clear":
      shell.clear();
      return;
    case "exit":
    case "logout":
      shell.close();
      return;
    case "sudo":
      print("guest is not in the sudoers file. This incident will be reported.", "err");
      found("sudo");
      return;
    case "rm":
      print("rm: refusing to remove this website. it took a while.", "err");
      return;
    case "xyzzy":
      print("Nothing happens. (you read the source. respect.)");
      found("source");
      return;
    case "ping":
      print("PONG");
      return;
    case "go":
      print("go: this site is TypeScript. the Go lives in the projects: cd projects");
      return;
    case "npm":
      print("up to date, audited 0 packages in 0s. this page ships no node_modules.");
      return;
    case "vim":
    case "emacs":
    case "nano":
      print(`${name}: not installed. good news: you can’t get stuck in it.`);
      return;
    default:
      print(`${name}: command not found. try help`, "err");
  }
}

export function Terminal() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: "amh shell. type `help` and press enter. esc closes." },
  ]);
  const [typed, setTyped] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const [value, setValue] = useState("");

  const print = useCallback((text: string, kind: Line["kind"] = "out") => {
    setLines((current) => [...current, { kind, text }]);
  }, []);

  const open = useCallback(() => {
    const node = dialog.current;
    if (!node || node.open) return;
    node.showModal();
    input.current?.focus();
    found("terminal");
  }, []);

  useEffect(() => {
    window.addEventListener("amh:terminal", open);
    return () => window.removeEventListener("amh:terminal", open);
  }, [open]);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) =>
    execute(raw, {
      print,
      clear: () => setLines([]),
      close: () => dialog.current?.close(),
      navigate: (href) => router.push(href),
      remember: (line) => setTyped((current) => [...current, line]),
      typed,
    });

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      const current = value;
      setValue("");
      setCursor(-1);
      void run(current);
    } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      if (typed.length === 0) return;
      const next =
        event.key === "ArrowUp"
          ? cursor === -1
            ? typed.length - 1
            : Math.max(0, cursor - 1)
          : cursor === -1
            ? -1
            : cursor + 1 >= typed.length
              ? -1
              : cursor + 1;
      setCursor(next);
      setValue(next === -1 ? "" : typed[next]);
    } else if (event.key === "Tab") {
      const names = Object.keys(commands).map((c) => c.split(" ")[0]);
      const matches = names.filter((n) => n.startsWith(value));
      if (value && matches.length === 1) {
        event.preventDefault();
        setValue(`${matches[0]} `);
      }
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      setLines([]);
    }
  };

  return (
    <dialog ref={dialog} className="terminal" aria-label="Terminal">
      <div className="terminal-bar">
        <span>guest@abdulmoizhussain.me</span>
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close terminal">
          [x]
        </button>
      </div>
      <div className="terminal-screen" ref={screen} onClick={() => input.current?.focus()}>
        <div role="log" aria-live="polite">
          {lines.map((line, index) => (
            <pre key={index} className={`terminal-${line.kind}`}>
              {line.text}
            </pre>
          ))}
        </div>
        <form
          className="terminal-input"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="terminal-command">{PROMPT}</label>
          <input
            id="terminal-command"
            ref={input}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </form>
      </div>
    </dialog>
  );
}
