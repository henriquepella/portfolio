"use client";

import { useEffect } from "react";

/**
 * Two small enhancements, wired once for the whole page through event
 * delegation (no per-card listeners, nothing re-renders):
 * - `.spotlight` cards: the light follows the pointer (--spot-x/--spot-y);
 * - stack tiles: pointing at or focusing a project link marks the
 *   technologies that project used (`[data-for~=slug]`) as related.
 * Without JavaScript the cards keep a static light and the links still work.
 */
export function PointerEffects() {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element).closest<HTMLElement>(".spotlight");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
    };

    const relate = (event: Event, on: boolean) => {
      const link = (event.target as Element).closest<HTMLElement>("[data-project]");
      const tile = link?.closest<HTMLElement>("[data-stack-tile]");
      if (!link || !tile) return;
      tile.toggleAttribute("data-relating", on);
      for (const chip of tile.querySelectorAll<HTMLElement>("[data-for]")) {
        const used = chip.dataset.for?.split(" ").includes(link.dataset.project ?? "");
        chip.toggleAttribute("data-related", on && Boolean(used));
      }
    };
    const enter = (event: Event) => relate(event, true);
    const leave = (event: Event) => relate(event, false);

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", enter);
    document.addEventListener("pointerout", leave);
    document.addEventListener("focusin", enter);
    document.addEventListener("focusout", leave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", enter);
      document.removeEventListener("pointerout", leave);
      document.removeEventListener("focusin", enter);
      document.removeEventListener("focusout", leave);
    };
  }, []);

  return null;
}
