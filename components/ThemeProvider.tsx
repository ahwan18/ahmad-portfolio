"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

type ResolvedScheme = "light" | "dark";

interface ThemeContextValue {
  resolvedTheme: ResolvedScheme;
  toggleTheme: () => void;
}

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): ResolvedScheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredOverride(): ResolvedScheme | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function applyScheme(override: ResolvedScheme | null) {
  if (typeof document === "undefined") return;
  const resolved = override ?? getSystemScheme();
  const root = document.documentElement;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');

  if (meta) {
    meta.content = override ?? "light dark";
  }

  root.classList.remove("light", "dark");
  root.classList.add(resolved);
}

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((cb) => cb());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot(): ResolvedScheme {
  return getStoredOverride() ?? getSystemScheme();
}

function getServerSnapshot(): ResolvedScheme {
  return "light";
}

const ThemeContext = createContext<ThemeContextValue>({
  resolvedTheme: "light",
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const resolvedTheme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    applyScheme(getStoredOverride());

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = () => {
      // Only follow OS changes when no explicit override is pinned
      applyScheme(getStoredOverride());
      notify();
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        applyScheme(getStoredOverride());
        notify();
      }
    };

    mql.addEventListener("change", handleMediaChange);
    window.addEventListener("storage", handleStorage);
    return () => {
      mql.removeEventListener("change", handleMediaChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const currentRendered = getSnapshot();
    const target: ResolvedScheme = currentRendered === "dark" ? "light" : "dark";
    const sys = getSystemScheme();

    try {
      if (target !== sys) {
        window.localStorage.setItem(STORAGE_KEY, target);
        applyScheme(target);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
        applyScheme(null);
      }
    } catch {
      applyScheme(target);
    }

    notify();
  }, []);

  return (
    <ThemeContext.Provider value={{ resolvedTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
