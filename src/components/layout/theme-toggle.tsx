"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const noopSubscribe = () => () => {};

/**
 * Dark is the default. Where the browser supports View Transitions the
 * swap is a short cross-fade; elsewhere (or with reduced motion) it is
 * instant.
 */
export function ThemeToggle({
  labels,
}: {
  labels: { toLight: string; toDark: string };
}) {
  const { resolvedTheme, setTheme } = useTheme();
  // false during SSR and hydration, so both renders agree.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const isLight = mounted && resolvedTheme === "light";
  const next = isLight ? "dark" : "light";

  const toggle = () => {
    const apply = () => {
      // Apply the class synchronously so the transition snapshots the new
      // theme; next-themes then persists the same value.
      const root = document.documentElement;
      root.classList.toggle("dark", next === "dark");
      root.classList.toggle("light", next === "light");
      root.style.colorScheme = next;
      setTheme(next);
    };
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (document.startViewTransition && !reduceMotion) {
      const transition = document.startViewTransition(apply);
      // The browser skips the animation when the viewport resizes mid-way
      // and rejects these promises; the theme has already been applied.
      transition.ready.catch(() => {});
      transition.finished.catch(() => {});
    } else {
      apply();
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={isLight ? labels.toDark : labels.toLight}
    >
      {isLight ? <Moon className="size-[18px]" /> : <Sun className="size-[18px]" />}
    </Button>
  );
}
