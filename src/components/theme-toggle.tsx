"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { playThemeClickSound } from "@/lib/theme-click-sound";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const toggleTheme = () => {
    playThemeClickSound();
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const applyTheme = () => {
      flushSync(() => {
        setTheme(next);
      });
      root.classList.toggle("dark", next === "dark");
    };

    if (
      typeof document.startViewTransition === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      root.classList.add(
        "theme-revealing",
        next === "dark" ? "theme-reveal-down" : "theme-reveal-up",
      );
      const transition = document.startViewTransition(applyTheme);
      void transition.finished.finally(() => {
        root.classList.remove(
          "theme-revealing",
          "theme-reveal-down",
          "theme-reveal-up",
        );
      });
    } else {
      applyTheme();
    }
  };

  if (!mounted) {
    return <span className={cn("inline-flex size-8 items-center justify-center", className)} />;
  }

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-primary active:scale-95",
        className,
      )}
    >
      {resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}
