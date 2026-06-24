import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/30 px-4 py-8 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-white/52 sm:flex-row">
        <a href="#top" className="flex items-center gap-2 font-display font-semibold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-cyan-200/30 bg-cyan-200/10">
            <Sparkles className="h-4 w-4 text-cyan-100" aria-hidden="true" />
          </span>
          Rishik Mora
        </a>
        <p>AI Engineer / Full Stack Developer / Builder</p>
        <p>Designed for Vercel, WebGL, and AI-native systems.</p>
      </div>
    </footer>
  );
}
