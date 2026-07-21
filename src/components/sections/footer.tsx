import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-card/60 px-4 py-8 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <a href="#top" className="flex items-center gap-2 font-display font-semibold text-foreground">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-primary/30 bg-primary/10">
            <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
          </span>
          Rishik Mora
        </a>
        <p>AI Engineer / Full Stack Developer / Builder</p>
        <p>Designed for Vercel, WebGL, and AI-native systems.</p>
      </div>
    </footer>
  );
}
