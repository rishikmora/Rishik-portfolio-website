import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto mb-10 max-w-3xl",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      <Badge variant="glow" className="mb-4">
        {eyebrow}
      </Badge>
      <h2 className="font-display text-3xl font-bold tracking-normal text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-white/64 sm:text-lg">{description}</p>
    </div>
  );
}
