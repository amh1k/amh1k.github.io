"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

const scenes = [
  {
    label: "identity",
    command: "portfolio inspect --focus backend",
    href: "#about",
    action: "inspect toolkit",
    output: [
      ["role", "backend-first full-stack engineer"],
      ["builds", "APIs · realtime systems · workers"],
      ["location", "Karachi, Pakistan"],
    ],
  },
  {
    label: "upstream",
    command: "oss summary --verified",
    href: "#open-source",
    action: "read contributions",
    output: [
      ["merged", "20 upstream pull requests"],
      ["scope", "7 open-source repositories"],
      ["flagship", "Alibaba OpenCodeReview"],
    ],
  },
  {
    label: "projects",
    command: "projects list --featured",
    href: "#projects",
    action: "open selected work",
    output: [
      ["01", "Mithril Tiles · realtime Go"],
      ["02", "Keepalive · workers and monitoring"],
      ["03", "Durin's Code · compiler and VM"],
    ],
  },
  {
    label: "status",
    command: "availability --engineering-roles",
    href: "mailto:abdulmoizx97@gmail.com",
    action: "start a conversation",
    output: [
      ["status", "open to engineering roles"],
      ["interest", "backend · platform · full-stack"],
      ["contact", "abdulmoizx97@gmail.com"],
    ],
  },
] as const;

export function CommandNarrative() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [showOutput, setShowOutput] = useState(false);
  const [paused, setPaused] = useState(false);
  const scene = scenes[sceneIndex];

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      const frame = window.requestAnimationFrame(() => {
        setTypedLength(scene.command.length);
        setShowOutput(true);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    if (paused) return;

    if (typedLength < scene.command.length) {
      const timer = window.setTimeout(
        () => setTypedLength((length) => length + 1),
        38,
      );
      return () => window.clearTimeout(timer);
    }

    if (!showOutput) {
      const timer = window.setTimeout(() => setShowOutput(true), 220);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setSceneIndex((index) => (index + 1) % scenes.length);
      setTypedLength(0);
      setShowOutput(false);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [paused, scene.command.length, showOutput, typedLength]);

  function selectScene(index: number) {
    setSceneIndex(index);
    setTypedLength(scenes[index].command.length);
    setShowOutput(true);
  }

  return (
    <aside
      className="command-narrative"
      aria-label="Interactive portfolio command summary"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <header className="command-narrative-head">
        <span>portfolio runtime</span>
        <strong><i aria-hidden="true" /> live</strong>
      </header>

      <div className="command-stage">
        <p className="typed-command">
          <span>~/amh1k&nbsp;❯</span>
          <strong>{scene.command.slice(0, typedLength)}</strong>
          <i aria-hidden="true" />
        </p>

        <div className={`command-output${showOutput ? " is-visible" : ""}`}>
          {scene.output.map(([key, value], index) => (
            <p key={key} style={{ "--row": index } as React.CSSProperties}>
              <span>{key}</span>
              <strong>{value}</strong>
            </p>
          ))}
          <a href={scene.href}>
            {scene.action} <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        </div>
      </div>

      <div className="command-scenes" aria-label="Choose command story">
        {scenes.map((item, index) => (
          <button
            type="button"
            key={item.label}
            aria-label={`Show ${item.label} command`}
            aria-pressed={index === sceneIndex}
            onClick={() => selectScene(index)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {item.label}
          </button>
        ))}
      </div>
    </aside>
  );
}
