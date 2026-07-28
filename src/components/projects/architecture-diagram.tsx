"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ChevronsRight, Workflow } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ArchTone, Architecture } from "@/lib/data";

const TONE_BG: Record<ArchTone, string> = {
  coral: "bg-pop-coral",
  cyan: "bg-pop-cyan",
  lime: "bg-pop-lime",
  marigold: "bg-pop-marigold",
  pink: "bg-pop-pink",
  violet: "bg-pop-violet",
};

/** Violet is the only stage colour dark enough to need the paper foreground. */
const TONE_TEXT: Record<ArchTone, string> = {
  coral: "text-pop-ink",
  cyan: "text-pop-ink",
  lime: "text-pop-ink",
  marigold: "text-pop-ink",
  pink: "text-pop-ink",
  violet: "text-pop-paper",
};

/**
 * System design diagram for a single project.
 *
 * Built from live text and CSS rather than an exported PNG: the diagram stays
 * crisp at any zoom, adapts to the viewport (a left-to-right pipeline on
 * desktop, a top-to-bottom one on mobile), and is fully readable by a screen
 * reader — none of which a flat image would give.
 */
export function ArchitectureDiagram({
  architecture,
  title,
}: {
  architecture: Architecture;
  title: string;
}) {
  const { summary, layers } = architecture;

  return (
    <div className="rounded-lg border-[3px] border-border bg-card p-5 shadow-brutal-lg sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span
          className="flex h-11 w-11 shrink-0 rotate-[-6deg] items-center justify-center rounded-lg border-[3px] border-border bg-pop-cyan shadow-brutal-sm"
          aria-hidden="true"
        >
          <Workflow className="h-5 w-5 text-pop-ink" />
        </span>
        <div className="min-w-0">
          <Badge variant="muted">System Design</Badge>
          <h4 className="mt-2 font-display text-xl font-bold text-foreground">
            {title} — architecture
          </h4>
        </div>
      </div>

      <p className="mb-6 max-w-3xl text-sm font-medium leading-6 text-muted-foreground">{summary}</p>

      {/* Horizontal on desktop, vertical on mobile. The wrapper scrolls rather
          than letting a wide pipeline push the page sideways. */}
      <div className="-mx-1 overflow-x-auto px-1 pb-2">
        <ol className="flex list-none flex-col gap-3 lg:min-w-[52rem] lg:flex-row lg:items-stretch lg:gap-0">
          {layers.map((layer, index) => (
            <React.Fragment key={layer.stage}>
              <motion.li
                className="flex-1 rounded-lg border-[3px] border-border bg-pop-cream p-3 shadow-brutal-sm"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: Math.min(index * 0.07, 0.35), duration: 0.45 }}
              >
                <p
                  className={`mb-2.5 rounded-md border-[3px] border-border px-2 py-1 text-center font-display text-[11px] font-bold uppercase tracking-[0.14em] shadow-brutal-sm ${TONE_BG[layer.tone]} ${TONE_TEXT[layer.tone]}`}
                >
                  {layer.stage}
                </p>
                <div className="space-y-1.5">
                  {layer.nodes.map((node) => (
                    <p
                      key={node}
                      className="rounded-md border-[3px] border-border bg-card px-2.5 py-1.5 text-center text-xs font-semibold leading-4 text-foreground"
                    >
                      {node}
                    </p>
                  ))}
                </div>
              </motion.li>

              {index < layers.length - 1 ? (
                <div
                  className="flex shrink-0 items-center justify-center py-1 lg:px-1.5 lg:py-0"
                  aria-hidden="true"
                >
                  <ChevronsRight className="h-5 w-5 rotate-90 text-foreground lg:rotate-0" />
                </div>
              ) : null}
            </React.Fragment>
          ))}
        </ol>
      </div>
    </div>
  );
}
