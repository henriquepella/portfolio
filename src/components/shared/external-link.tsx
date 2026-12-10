import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Link that leaves the site. The ↗ glyph is the only arrow used in the
 * interface, so it always means "opens elsewhere"; screen readers get the
 * same information as text.
 */
export function ExternalLink({
  href,
  children,
  newTabLabel,
  className,
}: {
  href: string;
  children: React.ReactNode;
  newTabLabel: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group/ext inline-flex items-center gap-1", className)}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="size-[0.95em] text-faint transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5 group-hover/ext:text-current"
      />
      <span className="sr-only"> {newTabLabel}</span>
    </a>
  );
}
