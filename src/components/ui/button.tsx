import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Neo-brutalist buttons: ink outline, hard offset shadow, lift on hover and
// collapse into the shadow on press. Ink text on every bright fill keeps
// contrast comfortably readable.
const buttonVariants = cva(
  [
    "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full",
    "border-[3px] border-border font-display font-semibold tracking-wide",
    "transition-[transform,box-shadow,background-color] duration-150",
    "hover:-translate-x-0.5 hover:-translate-y-0.5",
    "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-60 disabled:shadow-brutal-sm",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-pop-coral text-pop-ink shadow-brutal hover:bg-pop-pink hover:shadow-brutal-lg",
        secondary:
          "bg-pop-cyan text-pop-ink shadow-brutal hover:bg-pop-lime hover:shadow-brutal-lg",
        lime: "bg-pop-lime text-pop-ink shadow-brutal hover:bg-pop-marigold hover:shadow-brutal-lg",
        pink: "bg-pop-pink text-pop-ink shadow-brutal hover:bg-pop-violet hover:text-pop-paper hover:shadow-brutal-lg",
        violet:
          "bg-pop-violet text-pop-paper shadow-brutal hover:bg-pop-pink hover:text-pop-ink hover:shadow-brutal-lg",
        marigold:
          "bg-pop-marigold text-pop-ink shadow-brutal hover:bg-pop-coral hover:shadow-brutal-lg",
        paper:
          "bg-card text-foreground shadow-brutal hover:bg-pop-marigold hover:shadow-brutal-lg",
        ghost:
          "border-transparent bg-transparent text-foreground shadow-none hover:border-border hover:bg-card hover:shadow-brutal",
        link: "border-transparent bg-transparent text-foreground underline decoration-pop-coral decoration-[3px] underline-offset-4 shadow-none hover:-translate-y-0 hover:decoration-pop-pink",
        hologram:
          "bg-card text-foreground shadow-brutal-coral hover:bg-pop-lime hover:shadow-brutal-violet",
      },
      size: {
        default: "h-12 px-6 py-2 text-[0.95rem]",
        sm: "h-10 px-4 text-sm",
        lg: "h-14 px-8 text-lg",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
