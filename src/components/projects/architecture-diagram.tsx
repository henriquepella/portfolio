import type { ArchitectureDiagram as Diagram, Locale } from "@/types/content";

/**
 * Draws a project's architecture from its data: layers left to right, an
 * external service under the server. Plain HTML, so it scales with its
 * container (details appear only when there is room) and stays readable
 * by screen readers where it is not decorative.
 */
export function ArchitectureDiagram({
  diagram,
  locale,
}: {
  diagram: Diagram;
  locale: Locale;
}) {
  const last = diagram.layers.length - 1;

  return (
    <div className="@container w-full">
      <div className="[--gap:0.75rem] @md:[--gap:1.5rem] @3xl:[--gap:2.5rem]">
        <ol
          className="grid items-start gap-x-[var(--gap)]"
          style={{ gridTemplateColumns: `repeat(${diagram.layers.length}, minmax(0, 1fr))` }}
        >
          {diagram.layers.map((layer, index) => (
            <li
              key={layer.title.en}
              className="relative rounded-md border border-border-strong bg-background/85 p-2.5 shadow-[var(--frame-shadow)] backdrop-blur-sm @md:p-3.5 @3xl:p-5"
            >
              <p className="text-label font-medium @md:text-caption @3xl:text-body">
                {layer.title[locale]}
              </p>
              <p className="mt-0.5 font-mono text-[0.6875rem] leading-snug text-faint @3xl:text-tech">
                {layer.stack}
              </p>
              <ul className="mt-3 hidden space-y-1.5 border-t border-border pt-3 @2xl:block">
                {layer.items[locale].map((item) => (
                  <li key={item} className="flex gap-2 font-mono text-[0.6875rem] leading-snug text-muted @3xl:text-tech">
                    <span aria-hidden="true" className="project-dot mt-[0.45em] size-1 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {index < last ? (
                <span
                  aria-hidden="true"
                  className="absolute top-5 left-full flex w-[var(--gap)] items-center @3xl:top-7"
                >
                  <span className="project-dot h-px flex-1" />
                  <span className="project-dot size-1.5 shrink-0 rotate-45" />
                </span>
              ) : null}
            </li>
          ))}
        </ol>

        {diagram.external ? (
          <div
            className="mt-6 grid gap-x-[var(--gap)] @3xl:mt-10"
            style={{ gridTemplateColumns: `repeat(${diagram.layers.length}, minmax(0, 1fr))` }}
          >
            <div className="relative col-start-2 rounded-md border border-dashed border-border-strong bg-background/60 p-2.5 backdrop-blur-sm @md:p-3.5 @3xl:p-5">
              <span
                aria-hidden="true"
                className="absolute bottom-full left-1/2 h-6 border-l border-dashed border-border-strong @3xl:h-10"
              />
              <p className="text-label font-medium @md:text-caption @3xl:text-body">
                {diagram.external.title[locale]}
              </p>
              <p className="mt-0.5 font-mono text-[0.6875rem] leading-snug text-faint @3xl:text-tech">
                {diagram.external.note[locale]}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
