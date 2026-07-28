"use client";

import dynamic from "next/dynamic";
import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Orbit } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectSimulations } from "@/components/simulations/project-simulations";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { githubRepos, projects } from "@/lib/data";

const ProjectUniverseScene = dynamic(
  () => import("@/components/three/project-universe-scene").then((mod) => mod.ProjectUniverseScene),
  {
    ssr: false,
    loading: () => <div className="h-[540px] rounded-lg border border-border bg-card" />,
  },
);

export function ProjectsSection() {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const selectedProject = projects[selectedIndex];

  return (
    <section id="projects" className="section-shell">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Project universe, each planet carrying a real engineering proof."
          description="The orbit now reflects Rishik's resume and public GitHub work: autonomous agents, compiler engineering, LLM evaluation, computer vision, developer intelligence, and distributed systems."
          align="center"
          tone="marigold"
        />

        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            className="relative min-w-0 overflow-hidden rounded-lg border-[3px] border-border bg-card shadow-brutal-lg"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute left-5 top-5 z-10 flex -rotate-2 items-center gap-2 rounded-full border-[3px] border-border bg-pop-marigold px-3 py-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-pop-ink shadow-brutal-sm">
              <Orbit className="h-4 w-4" aria-hidden="true" />
              Planetary View
            </div>
            <ProjectUniverseScene selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
          </motion.div>

          <motion.aside
            key={selectedProject.title}
            className="hologram-border rounded-lg bg-card p-6 backdrop-blur-xl"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <Badge variant="glow">{selectedProject.metric}</Badge>
            <h3
              className="mt-5 font-display text-4xl font-bold text-foreground"
              style={{ textShadow: `4px 4px 0 ${selectedProject.color}` }}
            >
              {selectedProject.title}
            </h3>
            <p
              className="mt-3 inline-block rounded-md border-[3px] border-border px-2.5 py-1 font-display text-base font-bold text-pop-ink"
              style={{ backgroundColor: selectedProject.accent }}
            >
              {selectedProject.tagline}
            </p>
            <p className="mt-5 text-base font-medium leading-7 text-muted-foreground">{selectedProject.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.stack.map((item) => (
                <Badge key={item} variant="muted">
                  {item}
                </Badge>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-2.5">
              {projects.map((project, index) => {
                const active = selectedIndex === index;
                return (
                  <button
                    key={project.title}
                    type="button"
                    aria-pressed={active}
                    className={`rounded-md border-[3px] border-border px-3 py-3 text-left transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal ${
                      active ? "text-pop-ink shadow-brutal" : "bg-card text-foreground shadow-brutal-sm"
                    }`}
                    style={active ? { backgroundColor: project.color } : undefined}
                    onClick={() => setSelectedIndex(index)}
                  >
                    <span className="block font-display text-sm font-bold">{project.title}</span>
                    <span className={`mt-1 block text-xs font-semibold ${active ? "" : "text-muted-foreground"}`}>
                      {project.metric}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              {selectedProject.repoUrl ? (
                <Button asChild variant="secondary">
                  <a href={selectedProject.repoUrl} target="_blank" rel="noreferrer">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                </Button>
              ) : null}
              {selectedProject.liveUrl ? (
                <Button asChild variant="hologram">
                  <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live Demo
                  </a>
                </Button>
              ) : null}
              <Button asChild variant="ghost">
                <a href="#contact">
                  Discuss
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </motion.aside>
        </div>

        {/* Architecture for whichever planet is selected above. Keyed on the
            title so switching projects re-runs the stagger animation. */}
        <div className="mt-8">
          <ArchitectureDiagram
            key={selectedProject.title}
            architecture={selectedProject.architecture}
            title={selectedProject.title}
          />
        </div>

        <div className="mt-8">
          <ProjectSimulations />
        </div>

        <motion.div
          className="mt-8 rounded-lg border border-border bg-card p-4 backdrop-blur-xl sm:p-5"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
        >
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <Badge variant="glow">GitHub Orbit</Badge>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-normal text-foreground">
                19 public repositories across AI, ML, systems, web, mobile, and security.
              </h3>
            </div>
            <Button asChild variant="secondary" size="sm">
              <a href="https://github.com/rishikmora?tab=repositories" target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" aria-hidden="true" />
                All Repos
              </a>
            </Button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {githubRepos.map((repo, index) => (
              <motion.a
                key={repo.href}
                href={repo.href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-md border-[3px] border-border bg-card px-3 py-3 shadow-brutal-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-pop-lime hover:shadow-brutal"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(index * 0.025, 0.35), duration: 0.45 }}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="min-w-0 truncate font-display text-sm font-bold text-foreground">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                </span>
                <span className="mt-2 flex items-center gap-2 text-xs font-semibold text-muted-foreground group-hover:text-pop-ink">
                  <span className="rounded-sm border-[3px] border-border bg-pop-cyan px-1.5 py-0.5 text-pop-ink">
                    {repo.language}
                  </span>
                  <span className="truncate">{repo.signal}</span>
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
