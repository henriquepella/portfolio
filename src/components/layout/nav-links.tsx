"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { stripLocale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export interface NavItem {
  /** Locale-relative path: "" for home, "/projects", ... */
  path: string;
  href: string;
  label: string;
}

export function isActivePath(pathname: string, itemPath: string): boolean {
  const current = stripLocale(pathname);
  return itemPath === "" ? current === "" : current.startsWith(itemPath);
}

/** Desktop navigation. The active item gets aria-current and an accent rule. */
export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <ul className="flex items-center">
      {items.map((item) => {
        const active = isActivePath(pathname, item.path);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative inline-flex h-16 items-center px-3 text-caption transition-colors duration-200",
                "after:absolute after:inset-x-3 after:bottom-0 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-300",
                active
                  ? "text-foreground after:scale-x-100"
                  : "text-muted after:scale-x-0 after:opacity-40 hover:text-foreground hover:after:scale-x-100",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
