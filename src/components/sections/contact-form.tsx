"use client";

import * as React from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const emailjsConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const OWNER_EMAIL = "2005rishik@gmail.com";

const fieldClass =
  "w-full rounded-md border-[3px] border-border bg-card px-3.5 py-3 font-medium text-foreground shadow-brutal-inset transition placeholder:font-normal placeholder:text-muted-foreground/70 focus:outline-none focus:ring-4 focus:ring-pop-violet/40";

type Status = "idle" | "sending" | "success" | "error";

// Last resort: hand the visitor a pre-filled mail draft so the message is
// never simply lost when neither delivery path is available.
function mailtoFallback(name: string, email: string, message: string) {
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
}

export function ContactForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [honeypot, setHoneypot] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [note, setNote] = React.useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    if (honeypot) return; // bots fill hidden fields; humans never see this one

    setStatus("sending");
    setNote("");

    // 1. Server route (Resend). Keys stay server-side.
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email, message, honeypot }),
      });

      if (response.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        configured?: boolean;
      };

      // 400s are the visitor's input — surface them rather than falling through.
      if (response.status === 400 || response.status === 429) {
        setStatus("error");
        setNote(data.error ?? "Please check the form and try again.");
        return;
      }

      // Anything else (unconfigured, mail service down) → try the next path.
      if (data.configured !== false) {
        console.warn("Contact route failed, trying client fallback:", data.error);
      }
    } catch (error) {
      console.warn("Contact route unreachable, trying client fallback:", error);
    }

    // 2. EmailJS, if this deployment has it configured.
    if (emailjsConfigured) {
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
        return;
      } catch (error) {
        console.warn("EmailJS fallback failed:", error);
      }
    }

    // 3. Open a pre-filled draft in the visitor's mail client.
    setStatus("error");
    setNote("Opening your email app instead — your message is pre-filled and ready to send.");
    mailtoFallback(name, email, message);
  };

  return (
    <form
      onSubmit={submit}
      className="relative rounded-lg border-[3px] border-border bg-card p-6 shadow-brutal-lg"
      aria-label="Contact form"
    >
      <div
        className="absolute -right-3 -top-4 rotate-[10deg] rounded-full border-[3px] border-border bg-pop-lime px-3 py-1 font-display text-xs font-bold uppercase shadow-brutal-sm"
        aria-hidden="true"
      >
        Say hi
      </div>

      <h4 className="font-display text-2xl font-bold text-foreground">Send a direct message</h4>
      <p className="mt-1 text-sm font-medium text-muted-foreground">
        Goes straight to Rishik&apos;s inbox.
      </p>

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
            name="name"
            autoComplete="name"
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
            name="email"
            autoComplete="email"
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
            name="message"
            minLength={10}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="What are you building, or what should we talk about?"
            className={`${fieldClass} resize-none`}
          />
        </label>
      </div>

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.p
            key="success"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex items-center gap-2 rounded-md border-[3px] border-border bg-pop-lime px-3 py-2 text-sm font-bold text-pop-ink shadow-brutal-sm"
            role="status"
          >
            <CircleCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            Message sent — thanks for reaching out!
          </motion.p>
        ) : status === "error" ? (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex items-center gap-2 rounded-md border-[3px] border-border bg-pop-marigold px-3 py-2 text-sm font-bold text-pop-ink shadow-brutal-sm"
            role="status"
          >
            <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            {note || "Something went wrong — try the direct email link instead."}
          </motion.p>
        ) : null}
      </AnimatePresence>

      <Button type="submit" size="lg" className="mt-5 w-full" disabled={status === "sending"}>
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
