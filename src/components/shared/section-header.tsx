import { cn } from "@/lib/utils";

/**
 * Section opener: the title on the left seven columns, the description on
 * the right five. On the plain background a full-width hairline marks
 * where the section starts; inside a tinted band the band does that, so
 * pass `rule={false}`.
 */
export function SectionHeader({
  id,
  title,
  description,
  as: Heading = "h2",
  rule = true,
  className,
}: {
  /** Heading id, so the section can point to it with aria-labelledby. */
  id?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
  rule?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-y-4 md:grid-cols-12 md:gap-x-6",
        rule && "border-t border-border pt-8 md:pt-10",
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
        <p className="max-w-[46ch] text-lead text-muted md:col-span-5 md:self-end">
          {description}
        </p>
      ) : null}
    </div>
  );
}
