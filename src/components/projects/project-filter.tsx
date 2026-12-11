"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface FilterEntry {
  key: string;
  category: string;
  /** Card rendered on the server; this component only shows or hides it. */
  node: React.ReactNode;
}

/**
 * Category filter for /projects. Without JavaScript every project is
 * listed (the server renders them all), so the filter is a pure
 * enhancement. Only categories that have projects get a button.
 */
export function ProjectFilter({
  entries,
  options,
  labels,
}: {
  entries: FilterEntry[];
  options: { id: string; label: string }[];
  labels: {
    group: string;
    all: string;
    empty: string;
    emptyAction: string;
    resultCount: string;
  };
}) {
  const [active, setActive] = useState<string>("all");
  const visible =
    active === "all" ? entries : entries.filter((e) => e.category === active);
  const all = [{ id: "all", label: labels.all }, ...options];

  return (
    <>
      <div role="group" aria-label={labels.group} className="flex flex-wrap gap-2">
        {all.map((option) => {
          const count =
            option.id === "all"
              ? entries.length
              : entries.filter((e) => e.category === option.id).length;
          const pressed = active === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(option.id)}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-label transition-colors duration-200",
                pressed
                  ? "border-foreground bg-foreground text-background"
                  : "border-border-strong text-muted hover:border-foreground/60 hover:text-foreground",
              )}
            >
              {option.label}
              <span className={cn("tabular-nums", pressed ? "opacity-70" : "text-faint")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-4 text-label text-faint tabular-nums">
        {labels.resultCount
          .replace("{count}", String(visible.length))
          .replace("{total}", String(entries.length))}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-20">
          {visible.map((entry) => (
            <li key={entry.key}>{entry.node}</li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 border-t border-border py-16">
          <p className="text-lead text-muted">{labels.empty}</p>
          <button
            type="button"
            onClick={() => setActive("all")}
            className="mt-4 text-caption font-medium link"
          >
            {labels.emptyAction}
          </button>
        </div>
      )}
    </>
  );
}
