"use client";

import { useSyncExternalStore } from "react";

const THEMES = [
  { id: "green", label: "Green" },
  { id: "amber", label: "Amber" },
  { id: "white", label: "Cool white" },
] as const;

type ThemeId = (typeof THEMES)[number]["id"];

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  for (const listener of listeners) listener();
}

function isTheme(value: string | null): value is ThemeId {
  return value === "green" || value === "amber" || value === "white";
}

function getSnapshot(): ThemeId {
  const current = document.documentElement.getAttribute("data-theme");
  return isTheme(current) ? current : "green";
}

function getServerSnapshot(): ThemeId {
  return "green";
}

export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function choose(next: ThemeId) {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* This view keeps the choice when storage is blocked. */
    }
    notify();
  }

  return (
    <div className="theme-switch" role="group" aria-label="Theme">
      {THEMES.map((item) => (
        <button key={item.id} type="button" aria-pressed={theme === item.id} onClick={() => choose(item.id)}>
          {item.label}
        </button>
      ))}
    </div>
  );
}
