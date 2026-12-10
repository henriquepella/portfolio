import Image from "next/image";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { getDictionary } from "@/content/translations";
import { cn } from "@/lib/utils";
import type { Locale, Project } from "@/types/content";

/**
 * A project's media as a product shot: a panel tinted with the project's
 * color, a hairline grid, and the image in a frame that bleeds off the
 * bottom edge. Four honest states:
 * - a screenshot, framed as is;
 * - an illustration, framed with a visible "Illustration" tag;
 * - no image but a diagram, drawn from the project data and tagged;
 * - nothing yet, a typographic placeholder that says so.
 */
export function ProjectMedia({
  project,
  locale,
  sizes,
  preload = false,
  className,
}: {
  project: Project;
  locale: Locale;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  const t = getDictionary(locale).projects;
  const image = project.cover;
  const diagram = !image ? project.diagram : undefined;
  const tag = image?.illustration ? t.illustration : diagram ? t.diagram : null;

  return (
    <div
      style={{ "--project": project.accent } as React.CSSProperties}
      className={cn(
        "project-panel relative aspect-[16/10] overflow-hidden rounded-md border border-border",
        // A diagram needs more height than a screenshot on a phone.
        diagram && "max-sm:aspect-[4/3]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="grid-lines absolute inset-0 [--grid-size:2rem] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />

      {image ? (
        <div className="lift absolute inset-x-[7%] top-[12%] -bottom-px overflow-hidden rounded-t-md border border-b-0 border-border-strong bg-subtle shadow-[var(--frame-shadow)]">
          <Image
            src={image.src}
            alt={image.alt[locale]}
            fill
            sizes={sizes}
            preload={preload}
            className="media-reveal object-cover object-top"
          />
        </div>
      ) : diagram ? (
        // Top padding keeps the first layer clear of the tag.
        <div className="lift absolute inset-0 flex items-center px-[6%] pt-12 pb-6">
          <ArchitectureDiagram diagram={diagram} locale={locale} />
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
          <span className="text-label text-faint">{t.noImages}</span>
          <span aria-hidden="true" className="text-h2 break-words text-faint">
            {project.title[locale]}
          </span>
        </div>
      )}

      {tag ? (
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-sm border border-border bg-background/85 px-2 py-0.5 text-label text-muted backdrop-blur-sm">
          <span aria-hidden="true" className="project-dot size-1.5" />
          {tag}
        </span>
      ) : null}
    </div>
  );
}
