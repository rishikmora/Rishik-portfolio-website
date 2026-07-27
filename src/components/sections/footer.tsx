import { Heart, Sparkles } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";

const footerTicker = [
  "Let's build something loud",
  "Open to opportunities",
  "AI × Full Stack",
  "Say hello",
];

export function Footer() {
  return (
    <footer className="relative z-10">
      <Marquee items={footerTicker} className="bg-pop-lime" reverse speed={32} separator="★" />

      <div className="border-t-[3px] border-border bg-pop-ink px-4 py-10 text-pop-cream">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-sm font-medium sm:flex-row">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold text-pop-cream">
            <span className="flex h-9 w-9 rotate-[-6deg] items-center justify-center rounded-md border-[3px] border-pop-cream bg-pop-coral">
              <Sparkles className="h-4 w-4 text-pop-ink" aria-hidden="true" />
            </span>
            Rishik Mora
          </a>
          <p className="text-center">AI Engineer / Full Stack Developer / Builder</p>
          <p className="flex items-center gap-1.5 text-center">
            Built with
            <Heart className="h-4 w-4 text-pop-pink" aria-hidden="true" />
            WebGL, and too many colours.
          </p>
        </div>
      </div>

      <div className="h-3 rainbow-bar border-t-[3px] border-border" aria-hidden="true" />
    </footer>
  );
}
