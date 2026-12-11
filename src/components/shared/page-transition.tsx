import { ViewTransition } from "react";

/**
 * Page-to-page transition: the old page fades out, the new one settles in
 * (classes in globals.css). It has to wrap each page, not the layout:
 * layouts persist across navigations, so they never enter or exit.
 * Without browser support, or with reduced motion, pages swap instantly.
 */
export function PageTransition({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {/* One element, so the page moves as one snapshot. */}
      <div className={className}>{children}</div>
    </ViewTransition>
  );
}
