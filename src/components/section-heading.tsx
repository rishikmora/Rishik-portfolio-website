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
        "mx-auto mb-8 max-w-3xl sm:mb-10",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      <Badge variant="glow" className="mb-4">
        {eyebrow}
      </Badge>
      <h2 className="fluid-heading font-display font-bold tracking-normal text-foreground">
        {title}
      </h2>
      <p className="fluid-sub mt-4 leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}
