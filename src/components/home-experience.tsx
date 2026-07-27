"use client";

import dynamic from "next/dynamic";
import { SmoothScrollProvider } from "@/components/effects/smooth-scroll-provider";
import { CustomCursor } from "@/components/effects/custom-cursor";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { AudioProvider } from "@/components/audio/audio-provider";
import { AudioControl } from "@/components/audio/audio-control";
import { ChapterRail } from "@/components/sections/chapter-rail";
import { SiteNav } from "@/components/sections/site-nav";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { GithubIntelligenceSection } from "@/components/sections/github-intelligence-section";
import { TimelineSection } from "@/components/sections/timeline-section";
import { AchievementsSection } from "@/components/sections/achievements-section";
import { AIDashboardSection } from "@/components/sections/ai-dashboard-section";
import { WhyHireSection } from "@/components/sections/why-hire-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/sections/footer";
import { AIAssistantWidget } from "@/components/sections/ai-assistant-widget";
import { Marquee } from "@/components/ui/marquee";

const UniverseScene = dynamic(
  () => import("@/components/three/universe-scene").then((mod) => mod.UniverseScene),
  {
    ssr: false,
    loading: () => <div className="fixed inset-0 z-0 bg-space-noise" aria-hidden="true" />,
  },
);

export function HomeExperience() {
  return (
    <AudioProvider>
      <SmoothScrollProvider>
        <ScrollProgress />
        <CustomCursor />
        <UniverseScene />
        <SiteNav />
        <ChapterRail />
        <main className="relative z-10 overflow-hidden">
          {/* Chapter I — Command Center */}
          <HeroSection />
          {/* Chapter II — Meet Rishik */}
          <AboutSection />
          {/* Ticker strips break up the chapters — a signature Y2K divider. */}
          <Marquee
            items={["Skills", "Stack", "Systems", "Shipped"]}
            className="-rotate-1 scale-105 bg-pop-lime"
            separator="●"
            speed={30}
          />
          {/* Chapter III — Skill Galaxy */}
          <SkillsSection />
          {/* Chapter IV — Project Universe (now with interactive simulations) */}
          <ProjectsSection />
          <Marquee
            items={["Real Code", "Real Users", "Real Metrics", "Open Source"]}
            className="rotate-1 scale-105 bg-pop-pink"
            reverse
            separator="◆"
            speed={34}
          />
          {/* Chapter V — Live GitHub Intelligence */}
          <GithubIntelligenceSection />
          {/* Chapter VI — Experience Timeline */}
          <TimelineSection />
          {/* Achievement Command Center */}
          <AchievementsSection />
          {/* AI Command Center dashboard */}
          <AIDashboardSection />
          <Marquee
            items={["Hire Rishik", "Available Now", "Let's Talk", "AI × Full Stack"]}
            className="-rotate-1 scale-105 bg-pop-violet text-pop-paper"
            separator="★"
            speed={26}
          />
          {/* Chapter VII — Why Hire (recruiter conversion) */}
          <WhyHireSection />
          <TestimonialsSection />
          {/* Chapter VIII — Contact Portal */}
          <ContactSection />
        </main>
        <Footer />
        <AIAssistantWidget />
        <AudioControl />
      </SmoothScrollProvider>
    </AudioProvider>
  );
}
