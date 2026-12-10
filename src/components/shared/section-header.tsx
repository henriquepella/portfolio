import { cn } from "@/lib/utils";

/**
 * Section opener: a full-width hairline, the title on the left seven
 * columns, the description on the right five. The rule, not a label,
 * marks where a section starts.
 */
export function SectionHeader({
  id,
  title,
  description,
  as: Heading = "h2",
  className,
}: {
  /** Heading id, so the section can point to it with aria-labelledby. */
  id?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-y-5 border-t border-border pt-8 md:grid-cols-12 md:gap-x-6 md:pt-10",
        className,
      )}
    >
      <Heading
        id={id}
        className={cn(
          "md:col-span-7",
          Heading === "h1" ? "text-h1" : "text-h2",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p className="max-w-[46ch] text-lead text-muted md:col-span-5 md:pt-3">
          {description}
        </p>
      ) : null}
    </div>
  );
}
