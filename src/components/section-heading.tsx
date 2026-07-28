import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Each chapter gets its own candy accent so the page never settles into one
// colour — the maximalist version of a section rhythm.
const tones = {
  coral: { badge: "coral" as const, rule: "bg-pop-coral", blob: "bg-pop-marigold" },
  cyan: { badge: "cyan" as const, rule: "bg-pop-cyan", blob: "bg-pop-lime" },
  lime: { badge: "glow" as const, rule: "bg-pop-lime", blob: "bg-pop-cyan" },
  pink: { badge: "pink" as const, rule: "bg-pop-pink", blob: "bg-pop-violet" },
  violet: { badge: "violet" as const, rule: "bg-pop-violet", blob: "bg-pop-pink" },
  marigold: { badge: "default" as const, rule: "bg-pop-marigold", blob: "bg-pop-coral" },
};

export type SectionTone = keyof typeof tones;

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "coral",
  className,
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  tone?: SectionTone;
  className?: string;
}) {
  const t = tones[tone];

  return (
    <div
      className={cn(
        "relative mx-auto mb-10 max-w-3xl sm:mb-14",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      {/* Accent blob behind the heading — sits on its own layer below the type
          so it tints the corner rather than competing with the words. */}
      <div
        className={cn(
          "pointer-events-none absolute -top-10 -z-10 h-24 w-24 rounded-full border-[3px] border-border opacity-35",
          t.blob,
          align === "center" ? "left-1/2 -translate-x-1/2" : "-left-6",
        )}
        aria-hidden="true"
      />

      <div className={cn("relative flex", align === "center" ? "justify-center" : "justify-start")}>
        <Badge variant={t.badge} className="mb-5">
          {eyebrow}
        </Badge>
      </div>

      <h2 className="fluid-heading relative font-display font-bold text-foreground">{title}</h2>

      {/* Hand-drawn-ish underline. */}
      <div
        className={cn(
          "mt-4 h-2.5 w-40 max-w-full rounded-full border-[3px] border-border",
          t.rule,
          align === "center" && "mx-auto",
        )}
        aria-hidden="true"
      />

      <p className="fluid-sub relative mt-5 font-medium leading-7 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

/**
 * Second-tier heading for the back half of a merged section.
 *
 * Sections were consolidated (journey+achievements, github+dashboard,
 * hire+testimonials) so a recruiter scans fewer chapters. This keeps the two
 * halves legible as separate ideas without minting a new scroll anchor: the
 * dashed rule reads as "still the same chapter, next beat".
 */
export function SubHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative mb-8 mt-16 border-t-[3px] border-dashed border-border pt-10",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      <div className={cn("flex", align === "center" ? "justify-center" : "justify-start")}>
        <Badge variant="muted" className="mb-4">
          {eyebrow}
        </Badge>
      </div>
      <h3 className="font-display text-2xl font-bold text-foreground sm:text-3xl">{title}</h3>
      {description ? (
        <p
          className={cn(
            "mt-3 max-w-2xl text-sm font-medium leading-6 text-muted-foreground sm:text-base",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
