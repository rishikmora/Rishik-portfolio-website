"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/data";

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
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              className="relative min-h-[260px] overflow-hidden rounded-lg border border-border bg-card p-6 backdrop-blur-xl"
              style={{ y: index === 1 ? y1 : y2 }}
              initial={{ opacity: 0, y: 38 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.1, duration: 0.7 }}
              whileHover={{ y: -8, rotateX: 3, rotateY: index === 1 ? 3 : -3 }}
            >
              <div className="absolute right-5 top-5 text-primary/26">
                <Quote className="h-10 w-10" aria-hidden="true" />
              </div>
              <p className="relative text-lg leading-8 text-foreground/80">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="relative mt-8">
                <p className="font-display text-lg font-semibold text-foreground">{testimonial.name}</p>
                <p className="mt-1 text-sm text-portal-terracotta-dark/80">{testimonial.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
