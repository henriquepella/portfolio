"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Monogram } from "@/components/brand/monogram";
import { isActivePath, type NavItem } from "@/components/layout/nav-links";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/**
 * Full-screen menu below the md breakpoint. Radix provides the focus trap,
 * Escape to close, scroll lock and focus return to the trigger.
 */
export function MobileMenu({
  items,
  resume,
  labels,
}: {
  items: NavItem[];
  resume: { href: string; label: string; note: string };
  labels: { open: string; close: string; title: string };
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={labels.open} className="md:hidden">
          <Menu className="size-5" />
        </Button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="inset-0 flex flex-col bg-background"
        overlayClassName="bg-background"
      >
        <div className="container-page flex h-16 shrink-0 items-center justify-between border-b border-border">
          <Monogram className="h-[18px]" />
          <DialogTitle className="sr-only">{labels.title}</DialogTitle>
          <DialogClose asChild>
            <Button variant="ghost" size="icon" aria-label={labels.close}>
              <X className="size-5" />
            </Button>
          </DialogClose>
        </div>

        <nav aria-label={labels.title} className="container-page flex-1 overflow-y-auto py-8">
          <ul className="flex flex-col">
            {items.map((item) => {
              const active = isActivePath(pathname, item.path);
              return (
                <li key={item.href} className="border-b border-border">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-4 text-h3 transition-colors",
                      active ? "text-foreground" : "text-muted hover:text-foreground",
                    )}
                  >
                    {item.label}
                    {active ? (
                      <span aria-hidden="true" className="size-2 bg-accent" />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={resume.href}
            download
            className="mt-8 inline-flex items-baseline gap-2 text-lead link"
          >
            {resume.label}
            <span className="text-label text-faint">{resume.note}</span>
          </a>
        </nav>
      </DialogContent>
    </Dialog>
  );
}
