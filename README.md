# Rishik Mora — Cinematic 3D Portfolio

A premium, Awwwards-grade portfolio experience: an interactive AI headquarters built with
Next.js 15, React Three Fiber, GSAP, Framer Motion, and Lenis.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

To build for production:

```bash
npm run build
npm run start 
```

> Note: the build fetches Google Fonts (Inter + Space Grotesk) at build time, so it needs
> network access to `fonts.googleapis.com`. On any normal machine or Vercel this just works.

## Environment variables (all optional)

Copy `.env.example` to `.env.local`. **The site is fully functional with no keys at all** —
the features below degrade gracefully.

| Variable            | Powers                              | Without it |
|---------------------|-------------------------------------|------------|
| `ANTHROPIC_API_KEY` | Live "Ask Rishik AI" assistant      | Falls back to a built-in offline answer engine (still answers every suggested prompt) |
| `GITHUB_TOKEN`      | Higher GitHub API rate limit        | Uses public unauthenticated requests; shows a curated snapshot if rate-limited |
| `RESEND_API_KEY`    | Contact form → your inbox           | Falls back to EmailJS, then to a pre-filled mail draft |
| `CONTACT_TO_EMAIL`  | Where messages land                 | Defaults to `2005rishik@gmail.com` |
| `CONTACT_FROM_EMAIL`| The sender address                  | Defaults to Resend's zero-setup `onboarding@resend.dev` |

### Receiving email from the site

The contact form tries three paths in order, so a visitor's message is never lost:

1. **`POST /api/contact` → Resend** (recommended). Server-side, so the key is never
   exposed. Validates input, blocks header injection, throttles to 5 messages per IP
   per 10 minutes, and sets `reply_to` to the visitor so you can just hit reply.
2. **EmailJS**, if the three `NEXT_PUBLIC_EMAILJS_*` vars are set.
3. **A pre-filled `mailto:` draft** in the visitor's own mail client.

To turn on path 1: sign up free at [resend.com](https://resend.com) (3,000 emails/month),
create an API key, and put it in `.env.local` as `RESEND_API_KEY`. The default sender
(`onboarding@resend.dev`) needs no DNS setup but only delivers to your own Resend account
address — which is exactly what this form needs. On Vercel, add the same variable under
Project → Settings → Environment Variables.

Get an Anthropic key at https://console.anthropic.com. On Vercel, add these under
Project → Settings → Environment Variables.

## What's in this experience

The site is structured as an 8-chapter cinematic journey (see the chapter rail on the right
at desktop widths):

1. **Command Center** — animated hero with a live WebGL universe (aurora shader, particle
   field, constellations, shooting stars, orbiting satellites, energy pulses, and a
   scroll-driven cinematic camera that flies inward and banks with scroll velocity).
2. **Meet Rishik** — holographic 3D avatar + about.
3. **Skill Galaxy** — interactive 3D orbiting skill nodes.
4. **Project Universe** — clickable project planets **plus three runnable demos**:
   - *VaccSafe* — simulated YOLOv8 detection with animated bounding boxes + confidence.
   - *IPL Predictor* — pick two teams, run a simulated win-probability model.
   - *DevIQ Analyzer* — a multi-agent GitHub profile scan that streams verdicts.
5. **Live GitHub Intelligence** — **real-time** stats fetched from the GitHub API: repos,
   stars, forks, followers, animated language distribution, a contribution heatmap, and
   top repositories. Cached at the edge for an hour.
6. **Experience Timeline** — scroll-driven 3D orbit + journey cards.
7. **Why Hire Rishik** — recruiter conversion section with animated metrics, reason cards,
   and a clear call to action.
8. **Contact Portal** — direct channels with a particle burst on copy.

### Always-on systems

- **Ask Rishik AI** (bottom-right) — a streaming recruiter assistant. With an Anthropic key
  it answers live via Claude, grounded strictly in Rishik's real facts; without one it uses
  a **24-topic weighted-scoring offline engine** that answers a wide range of questions
  (education, individual projects, each skill area, availability, goals, contact, greetings)
  so it never looks broken. Typing animation, suggested prompts, glassmorphism, full mobile support.
- **Ambient audio** (bottom-left) — opt-in Web Audio synthesis (no audio files). Subtle
  hover/click/transition sounds + an atmospheric drone, with a mute toggle and volume slider.
  Off by default to respect autoplay policies.
- **Premium micro-interactions** — magnetic buttons, custom cursor, scroll progress, smooth
  Lenis scrolling, and reveal animations throughout.

## Fully responsive & device-adaptive

The experience is hardened for phones, tablets, and desktops:

- A `useDevice` hook detects screen size, touch, and a performance tier (from CPU cores +
  device memory + reduced-motion preference).
- The background 3D universe **scales its complexity to the device** — particle counts,
  orbiting satellites, render resolution (DPR), and post effects all step down on low-end
  phones (1800 → 500 particles), and the scene switches to on-demand rendering when the user
  prefers reduced motion. Battery- and FPS-friendly.
- Fluid typography (`clamp()`-based headings), mobile-scaled section padding, dynamic
  viewport height (`dvh`), and safe-area insets for notched phones (nav, chatbot, audio control).
- Full-width hero CTAs on mobile for big tap targets; all embedded 3D scenes are DPR-capped;
  the heaviest WebGL canvas is gated behind a `LazyMount` so scenes don't all initialize at once.

## Architecture notes

- New API routes live under `src/app/api/chat` (Claude streaming) and `src/app/api/github`
  (live GitHub aggregation). Both are Edge runtime.
- The AI knowledge base is a single source of truth at `src/lib/knowledge.ts` — edit it to
  change what the assistant knows.
- The audio engine (`src/lib/audio-engine.ts`) synthesizes all sound at runtime.
- Everything respects `prefers-reduced-motion`.

Original architecture, components, and design system were preserved and extended — no working
features were removed.
