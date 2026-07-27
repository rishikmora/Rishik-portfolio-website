"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/data";

const cardStyles = [
  { tint: "bg-pop-lime", tilt: "-rotate-2", quote: "bg-pop-coral" },
  { tint: "bg-pop-cyan", tilt: "rotate-1", quote: "bg-pop-violet" },
  { tint: "bg-pop-marigold", tilt: "rotate-2", quote: "bg-pop-pink" },
];

export function TestimonialsSection() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0.45, 0.9], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0.45, 0.9], [-30, 50]);

  return (
    <section id="testimonials" className="section-shell">
      <div className="container mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="Floating signal cards for the portfolio narrative."
          description="Until real testimonials are added, these cards frame the observable strengths from the resume and GitHub portfolio without inventing named endorsements."
          align="center"
          tone="pink"
        />
        <div className="scene-3d grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => {
            const style = cardStyles[index % cardStyles.length];
            return (
              <motion.article
                key={testimonial.name}
                className={`relative min-h-[260px] rounded-lg border-[3px] border-border p-6 text-pop-ink shadow-brutal-lg ${style.tint} ${style.tilt}`}
                style={{ y: index === 1 ? y1 : y2 }}
                initial={{ opacity: 0, y: 38 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.1, duration: 0.7 }}
                whileHover={{ y: -10, rotate: 0, scale: 1.02 }}
              >
                <span
                  className={`absolute -right-3 -top-4 flex h-12 w-12 rotate-12 items-center justify-center rounded-full border-[3px] border-border shadow-brutal-sm ${style.quote}`}
                  aria-hidden="true"
                >
                  <Quote className="h-5 w-5 text-pop-ink" />
                </span>
                <p className="relative text-lg font-semibold leading-8">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="relative mt-8 inline-block rounded-md border-[3px] border-border bg-card px-3 py-2 shadow-brutal-sm">
                  <p className="font-display text-lg font-bold text-foreground">{testimonial.name}</p>
                  <p className="mt-0.5 text-sm font-semibold text-muted-foreground">{testimonial.role}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
