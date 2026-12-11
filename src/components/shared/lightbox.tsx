"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

/**
 * Opens one image full screen. `children` is the trigger's content (a
 * thumbnail or a text label). Escape, the close button or a click anywhere
 * on the backdrop closes it; focus returns to the trigger.
 */
export function Lightbox({
  src,
  alt,
  children,
  triggerLabel,
  closeLabel,
  triggerClassName,
}: {
  src: string;
  alt: string;
  children: React.ReactNode;
  /**
   * Accessible name for an image-only trigger, e.g. "Enlarge image: Dashboard".
   * Omit when the trigger shows text: that text is its name (WCAG 2.5.3).
   */
  triggerLabel?: string;
  closeLabel: string;
  triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" aria-label={triggerLabel} className={triggerClassName}>
          {children}
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="inset-0 flex items-center justify-center p-4 sm:p-12"
        overlayClassName="bg-background/95"
      >
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <div
          className="relative h-full w-full cursor-zoom-out"
          onClick={() => setOpen(false)}
        >
          <Image src={src} alt={alt} fill sizes="100vw" className="object-contain" />
        </div>
        <DialogClose asChild>
          <Button
            variant="secondary"
            size="icon"
            aria-label={closeLabel}
            className="absolute top-4 right-4 bg-background"
          >
            <X className="size-5" />
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
