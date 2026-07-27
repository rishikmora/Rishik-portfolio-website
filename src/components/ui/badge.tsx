import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Sticker-style badges: pill shaped, ink outlined, hard shadow, and tilted a
// few degrees so they read as things stuck onto the page.
const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border-[3px] border-border px-3 py-1 font-display text-xs font-semibold uppercase tracking-wider transition-transform duration-200 hover:rotate-0 hover:scale-[1.04]",
  {
    variants: {
      variant: {
        default: "-rotate-2 bg-pop-marigold text-pop-ink shadow-brutal-sm",
        muted: "-rotate-1 bg-card text-foreground shadow-brutal-sm",
        glow: "-rotate-2 bg-pop-lime text-pop-ink shadow-brutal",
        coral: "rotate-2 bg-pop-coral text-pop-ink shadow-brutal",
        cyan: "-rotate-2 bg-pop-cyan text-pop-ink shadow-brutal",
        pink: "rotate-1 bg-pop-pink text-pop-ink shadow-brutal",
        violet: "-rotate-1 bg-pop-violet text-pop-paper shadow-brutal",
        flat: "rotate-0 bg-card text-foreground shadow-none",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
