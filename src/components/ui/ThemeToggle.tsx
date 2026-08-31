"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const THEME_EVENT = "themechange";

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

/** Matches the light-first default so the server render and the pre-hydration
 * paint agree; useSyncExternalStore corrects to the real value right after. */
function getServerSnapshot(): Theme {
  return "light";
}

/**
 * Sun/moon toggle. Reads the data-theme attribute set synchronously by the
 * beforeInteractive init script in layout.tsx via useSyncExternalStore, so
 * it stays correct across hydration without a manual effect + setState.
 */
export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      }
      className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-text-secondary transition-colors duration-300 hover:text-accent"
      data-cursor="hover"
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
