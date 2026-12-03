"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

const KEY = "mzk-theme";

function applyTheme(theme: "light" | "dark", animate: boolean) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add("theme-anim");
    window.setTimeout(() => root.classList.remove("theme-anim"), 350);
  }
  root.dataset.theme = theme;
}

export function ThemeToggle() {
  // Follow the system theme live, but only while the visitor has not chosen one.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      try {
        if (localStorage.getItem(KEY)) return;
      } catch {
        /* storage unavailable */
      }
      applyTheme(mq.matches ? "dark" : "light", true);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next, true);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
    >
      <Sun size={16} strokeWidth={1.75} className="icon-sun" aria-hidden />
      <Moon size={16} strokeWidth={1.75} className="icon-moon" aria-hidden />
    </button>
  );
}
