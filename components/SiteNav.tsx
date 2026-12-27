"use client";

import { useEffect, useSyncExternalStore } from "react";

/* Site controls: All sites, GitHub, theme. Same controls on every btaira.github.io page. */
type Theme = "light" | "dark" | "auto";

const KEY = "bt-theme";
const ICON: Record<Theme, string> = {
  light: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6m12.8 12.8L20 20M4 20l1.6-1.6M18.4 5.6L20 4",
  dark: "M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5z",
  auto: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 2v20",
};

let current: Theme | null = null;
const listeners = new Set<() => void>();

const read = (): Theme => {
  if (current) return current;
  let saved: string | null = null;
  try { saved = localStorage.getItem(KEY); } catch {}
  current = saved === "light" || saved === "dark" ? saved : "auto";
  return current;
};
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
};
const choose = (theme: Theme) => {
  current = theme;
  try { localStorage.setItem(KEY, theme); } catch {}
  listeners.forEach((fn) => fn());
};

export default function SiteNav() {
  const theme = useSyncExternalStore(subscribe, read, () => "auto" as Theme);

  useEffect(() => {
    const root = document.documentElement;
    const value = read();
    if (value === "auto") delete root.dataset.theme;
    else root.dataset.theme = value;
  }, [theme]);

  return (
    <div className="site-nav" role="group" aria-label="Site">
      <a href="https://btaira.github.io/ai-github-pages/" title="All sites" aria-label="All sites">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" /></svg>
        <span>All sites</span>
      </a>
      <a href="https://github.com/btaira/VibeVault260" title="GitHub repository" aria-label="GitHub repository">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 22v-3.6c0-.9.1-1.4.6-1.9-3.7-.5-7.2-1.6-7.2-7A5.5 5.5 0 0 1 4 5.6 5.2 5.2 0 0 1 4.1 2S5.6 1.6 8 3.4a14 14 0 0 1 8 0C18.4 1.6 19.9 2 19.9 2a5.2 5.2 0 0 1 .1 3.6 5.5 5.5 0 0 1 1.6 3.9c0 5.4-3.5 6.5-7.2 7 .5.5.6 1.1.6 2V22M9 19.5c-4.8 1.7-4.6-2.7-7-2.7" /></svg>
        <span>GitHub</span>
      </a>
      <label className="site-theme" title="Color theme">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path id="theme-icon" d={ICON[theme]} /></svg>
        <select id="theme" aria-label="Color theme" value={theme} onChange={(e) => choose(e.target.value as Theme)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="auto">Auto</option>
        </select>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </label>
    </div>
  );
}
