"use client";

import { cn } from "@/lib/utils";

// Scrolling ticker strip. The item list is rendered twice so the -50%
// translate loops seamlessly; the duplicate is hidden from assistive tech.
export function Marquee({
  items,
  className,
  reverse = false,
  speed = 28,
  separator = "✦",
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
  speed?: number;
  separator?: string;
}) {
  const row = (copy: number) => (
    <div className="flex shrink-0 items-center" aria-hidden={copy === 1 ? true : undefined}>
      {items.map((item, index) => (
        <span key={`${copy}-${item}-${index}`} className="flex items-center">
          <span className="whitespace-nowrap px-5 font-display text-lg font-semibold uppercase tracking-wider sm:text-xl">
            {item}
          </span>
          <span aria-hidden="true" className="text-xl opacity-70">
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn(
        "relative flex overflow-hidden border-y-[3px] border-border bg-pop-marigold py-2.5 text-pop-ink",
        className,
      )}
    >
      <div
        className={cn("flex w-max", reverse ? "animate-marquee-reverse" : "animate-marquee")}
        style={{ animationDuration: `${speed}s` }}
      >
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
