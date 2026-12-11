"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  email: string;
  label: string;
  copiedLabel: string;
  className?: string;
};

/** Icon button next to the email: copies it and confirms out loud for screen readers. */
export function CopyEmail({ email, label, copiedLabel, className }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked (permissions, insecure context): the mailto link still works.
    }
  }

  const Icon = copied ? Check : Copy;

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? copiedLabel : label}
        title={copied ? copiedLabel : label}
        className={cn(
          "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border text-muted transition-[color,border-color,background-color,transform] duration-200 hover:border-border-strong hover:text-foreground active:scale-95",
          copied && "border-accent/50 text-accent hover:text-accent",
          className,
        )}
      >
        <Icon aria-hidden="true" className="size-4" />
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </>
  );
}
