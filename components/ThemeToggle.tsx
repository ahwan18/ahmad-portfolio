"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const actionLabel =
    resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center text-ink transition-colors duration-150 hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      aria-label={actionLabel}
    >
      <Sun className="theme-icon-sun h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
      <Moon className="theme-icon-moon h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
