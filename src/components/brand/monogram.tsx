import { cn } from "@/lib/utils";

/**
 * The "HP." monogram, drawn on a 12-unit stroke grid so it holds up at 16px
 * (favicon) and at poster size (Open Graph). Letters use currentColor; the
 * square full stop is the single accent, cut like Geist's period so it
 * matches the one that ends the hero name.
 * Geometry is mirrored in src/app/icon.svg and the OG image: keep in sync.
 */
export const MONOGRAM_LETTERS =
  "M6 22h12v22h16V22h12v56H34V56H18v22H6Z M54 22H76A17 17 0 0 1 76 56H66V78H54Z M66 34H76A5 5 0 0 1 76 44H66Z";

export const MONOGRAM_VIEWBOX = "2 18 112 64";

export function Monogram({
  className,
  title,
}: {
  className?: string;
  /** Omit when the surrounding link already carries an accessible name. */
  title?: string;
}) {
  return (
    <svg
      viewBox={MONOGRAM_VIEWBOX}
      className={cn("h-5 w-auto", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <path fill="currentColor" fillRule="evenodd" d={MONOGRAM_LETTERS} />
      <rect x="98" y="66" width="12" height="12" className="fill-accent" />
    </svg>
  );
}
