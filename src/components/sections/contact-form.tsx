"use client";

import * as React from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const isConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const fieldClass =
  "w-full rounded-xl border border-border bg-muted/50 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition focus:border-primary/50 focus:outline-none";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [honeypot, setHoneypot] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isConfigured || status === "sending") return;
    if (honeypot) return; // bots fill hidden fields; humans never see this one

    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID!,
        TEMPLATE_ID!,
        { from_name: name, from_email: email, message },
        { publicKey: PUBLIC_KEY! },
      );
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={submit}
      className="hologram-border rounded-lg bg-card p-6 backdrop-blur-xl"
      aria-label="Contact form"
    >
      <h4 className="font-display text-lg font-semibold text-foreground">Send a direct message</h4>
      <p className="mt-1 text-sm text-muted-foreground">Goes straight to Rishik&apos;s inbox.</p>

      <input
        type="text"
        value={honeypot}
        onChange={(event) => setHoneypot(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="mt-5 grid gap-3">
        <label className="block">
          <span className="sr-only">Name</span>
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="sr-only">Message</span>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="What are you building, or what should we talk about?"
            className={`${fieldClass} resize-none`}
          />
        </label>
      </div>

      {!isConfigured ? (
        <p className="mt-4 rounded-lg border border-amber-600/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-700">
          Email delivery isn&apos;t configured yet — use the direct links instead.
        </p>
      ) : null}

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.p
            key="success"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex items-center gap-2 text-sm text-emerald-700"
          >
            <CircleCheck className="h-4 w-4" aria-hidden="true" />
            Message sent — thanks for reaching out.
          </motion.p>
        ) : status === "error" ? (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex items-center gap-2 text-sm text-red-700"
          >
            <CircleAlert className="h-4 w-4" aria-hidden="true" />
            Something went wrong — try the direct email link instead.
          </motion.p>
        ) : null}
      </AnimatePresence>

      <Button type="submit" size="lg" className="mt-5 w-full" disabled={!isConfigured || status === "sending"}>
        {status === "sending" ? (
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-5 w-5" aria-hidden="true" />
        )}
        {status === "sending" ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
