import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

/**
 * Two weights of action, on purpose. Primary inverts the page (foreground
 * fill); secondary is a hairline outline. The accent color is never a
 * button fill: it is reserved for focus, active state and the brand dot.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-200 select-none active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-background hover:bg-foreground/85",
        secondary:
          "border border-border-strong text-foreground hover:border-foreground/60 hover:bg-subtle",
        ghost: "text-muted hover:bg-subtle hover:text-foreground",
      },
      size: {
        sm: "h-9 px-3 text-label",
        md: "h-11 px-5 text-caption",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
