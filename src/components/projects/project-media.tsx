import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Locale, ProjectImage } from "@/types/content";

/**
 * Frame for a project image. Three honest states:
 * - a screenshot, shown as is;
 * - an illustration, shown with a visible "Illustration" tag;
 * - nothing yet, shown as a typographic placeholder that says so.
 */
export function ProjectMedia({
  image,
  title,
  locale,
  sizes,
  preload = false,
  labels,
  className,
}: {
  image?: ProjectImage;
  title: string;
  locale: Locale;
  sizes: string;
  preload?: boolean;
  labels: { illustration: string; noImages: string };
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-subtle",
        className,
      )}
    >
      {image ? (
        <>
          <Image
            src={image.src}
            alt={image.alt[locale]}
            fill
            sizes={sizes}
            preload={preload}
            className="media-reveal zoom-on-hover object-cover object-top"
          />
          {image.illustration ? (
            <span className="absolute top-3 left-3 rounded-sm bg-background/85 px-2 py-0.5 text-label text-muted backdrop-blur-sm">
              {labels.illustration}
            </span>
          ) : null}
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
          <span className="text-label text-faint">{labels.noImages}</span>
          <span
            aria-hidden="true"
            className="text-h2 break-words text-faint"
          >
            {title}
          </span>
        </div>
      )}
    </div>
  );
}
