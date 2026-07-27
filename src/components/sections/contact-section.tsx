"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, Copy, Download, Send, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Magnetic } from "@/components/effects/magnetic";
import { ContactForm } from "@/components/sections/contact-form";
import { contactLinks } from "@/lib/data";

const channelTints = ["hover:bg-pop-lime", "hover:bg-pop-marigold", "hover:bg-pop-pink"];

export function ContactSection() {
  const [copied, setCopied] = React.useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("2005rishik@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="section-shell pb-10">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact Portal"
          title="Open a channel for products, internships, collaborations, or bold AI ideas."
          description="The fastest path is a direct message. The best path is a hard problem, a clear mission, and enough ambition to make the room feel different."
          align="center"
          tone="lime"
        />

        <motion.div
          className="relative overflow-hidden rounded-2xl border-[3px] border-border bg-pop-cyan p-5 shadow-brutal-xl sm:p-8"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <div className="pointer-events-none absolute inset-0 pattern-dots opacity-50" aria-hidden="true" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <Badge variant="pink">Transmission Ready</Badge>
              <h3 className="mt-5 font-display text-4xl font-bold text-pop-ink sm:text-5xl">
                Build something that deserves attention.
              </h3>
              <p className="mt-5 max-w-2xl rounded-xl border-[3px] border-border bg-card p-4 text-base font-medium leading-7 text-foreground shadow-brutal">
                Rishik is open to AI engineering opportunities, full stack product work, technical collaborations, and
                projects that reward taste as much as technical range.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <Button asChild size="lg">
                    <a href="mailto:2005rishik@gmail.com">
                      <Send className="h-5 w-5" aria-hidden="true" />
                      Send Email
                    </a>
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button type="button" size="lg" variant="lime" onClick={copyEmail}>
                    {copied ? <Check className="h-5 w-5" aria-hidden="true" /> : <Copy className="h-5 w-5" aria-hidden="true" />}
                    {copied ? "Copied" : "Copy Email"}
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button asChild size="lg" variant="violet">
                    <a href="/rishik-mora-resume.pdf" download>
                      <Download className="h-5 w-5" aria-hidden="true" />
                      Resume
                    </a>
                  </Button>
                </Magnetic>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <ContactForm />
              <div className="grid gap-3">
                {contactLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                      className={`group flex items-center justify-between rounded-lg border-[3px] border-border bg-card p-4 shadow-brutal transition-all duration-150 hover:-translate-y-1 hover:shadow-brutal-lg ${channelTints[index % channelTints.length]}`}
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08, duration: 0.62 }}
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-12 w-12 rotate-[-6deg] items-center justify-center rounded-md border-[3px] border-border bg-pop-marigold shadow-brutal-sm transition-transform group-hover:rotate-0">
                          <Icon className="h-5 w-5 text-pop-ink" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-display text-lg font-bold text-foreground">{link.label}</span>
                          <span className="mt-0.5 block text-sm font-semibold text-muted-foreground group-hover:text-pop-ink">
                            Launch channel
                          </span>
                        </span>
                      </span>
                      <Sparkles className="h-5 w-5 text-foreground" aria-hidden="true" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
          {copied ? (
            <motion.div
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-hidden="true"
            >
              {Array.from({ length: 18 }, (_, index) => (
                <motion.span
                  key={index}
                  className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-primary"
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                  animate={{
                    x: Math.cos(index) * (80 + index * 7),
                    y: Math.sin(index) * (80 + index * 7),
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              ))}
            </motion.div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
