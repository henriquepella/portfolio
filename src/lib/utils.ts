import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// The type scale in globals.css (text-caption, text-h2, ...) is unknown to
// tailwind-merge, which would otherwise read it as a text color and drop
// the real color class next to it (e.g. a button's text-background).
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display",
            "h1",
            "h2",
            "h3",
            "lead",
            "body",
            "caption",
            "label",
            "tech",
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
