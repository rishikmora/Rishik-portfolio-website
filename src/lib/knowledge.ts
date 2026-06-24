// Single source of truth describing Rishik for the AI recruiter assistant.
// Used both to build the Claude system prompt (server route) and to power the
// offline fallback engine (client) so the widget always answers usefully.

export const PROFILE = {
  name: "Rishik Mora",
  title: "AI Engineer • Full Stack Developer • Builder",
  location: "Hyderabad, India",
  email: "2005rishik@gmail.com",
  github: "https://github.com/rishikmora",
  githubHandle: "rishikmora",
  linkedin: "https://www.linkedin.com/in/rishikmora",
  education:
    "B.Tech in Computer Science & Engineering at CMR College of Engineering & Technology (CGPA 8.4/10), graduating May 2027.",
  currentRole:
    "Full Stack Developer & ML Intern at Hexart, where he led VaccSafe — a YOLOv8 veterinary image-detection system.",
  ambition:
    "Targeting a top-tier AI engineering role and building toward founding an AI-native product company.",
} as const;

export const RESUME_URL = "/rishik-mora-resume.pdf";

// Compact, factual knowledge the assistant is allowed to draw from.
export const KNOWLEDGE_BASE = `
# Rishik Mora — Profile

## Identity
- AI Engineer, Full Stack Developer, and systems builder based in Hyderabad, India.
- B.Tech CSE at CMR College of Engineering & Technology, CGPA 8.4/10, graduating May 2027.
- Currently Full Stack Developer & ML Intern at Hexart (Nov 2025 onward), owning VaccSafe end-to-end.
- Email: 2005rishik@gmail.com · GitHub: github.com/rishikmora · LinkedIn: linkedin.com/in/rishikmora

## What he's known for
Rishik builds production-minded systems that go well beyond tutorial projects: autonomous AI agents,
LLM evaluation/red-teaming platforms, computer vision, compiler engineering, and full stack products
with real deployment habits (Docker, CI/CD, observability, Vercel).

## Flagship projects
1. RiMo AI — A 10-agent autonomous AI software-engineering org that plans, builds, reviews, tests,
   secures, and ships software. Memory, GitHub integration, human approval gates, ops dashboard.
   Stack: Python, FastAPI, Next.js, PostgreSQL, Redis, Docker, Kubernetes.
2. MiniLang Compiler — A research-grade compiler in C++17: lexer, recursive-descent parser, AST,
   SSA-form optimizations, graph-coloring register allocation, LLVM IR, bytecode VM, x86-64 output. 7,400+ LOC.
3. MARS — A 6-agent research & debate system (planner, two researchers, critic, skeptic, synthesizer)
   streaming over SSE with confidence scoring, BM25+RRF retrieval, evidence-graph reasoning.
4. LLM-EVAL — Evaluation & red-teaming platform: adversarial prompts, LLM-as-judge, 8 quality metrics,
   MLflow tracking, Celery, Redis, Streamlit dashboards, regression gates. Uses Prometheus + Gemini 2.0 Flash.
5. DevIQ GitHub Analyzer — A 7-agent developer-intelligence platform analyzing GitHub profiles across
   architecture, code quality, security, and career readiness. 100+ real users, deployed on Vercel,
   multi-LLM router across Anthropic/OpenAI/Gemini/Groq.
6. VaccSafe — Hexart internship build. YOLOv8 veterinary image detection: 500+ annotated images,
   handled low-light/partial-record edge cases, REST API returning results in under 2 seconds,
   reduced model misclassification by ~18%.
7. IPL Auction — A deployed cricket-auction strategy interface (Supabase, PostgreSQL stored procedures,
   WebRTC voice, real-time multi-room draft engine).
8. Distributed Key-Value Store — Go-based distributed systems lab (storage primitives, reliability, concurrency).

## Skills (operational depth)
- Python (FastAPI services, ML workflows, LLM eval, agent pipelines) — expert
- TypeScript / React / Next.js (typed product surfaces, streaming UIs, dashboards) — expert
- C++17 (compiler engineering, SSA, optimization, x86-64) — strong
- AI Agents (multi-agent planning, debate, reviewer loops, approval gates) — expert
- LLM Evals (judge models, adversarial red-teaming, RAG faithfulness, regression gates) — expert
- Supabase / PostgreSQL / pgvector — strong
- Infra: Docker, Redis, Kubernetes, GitHub Actions, Prometheus, OpenTelemetry, CI/CD, Vercel — strong

## Experience timeline
Student (CMR CSE) → Full stack & systems foundation → Hexart intern → Computer-vision delivery owner
→ AI builder (agents, evals, autonomous software) → aspiring AI-native founder.

## Achievements / signals
- Hexart internship with real project ownership and an HR call from Amazon SDE.
- 19+ public GitHub repositories across AI, ML, systems, security, mobile, and web.
- Multi-agent systems with live streaming UX; full LLM eval & red-teaming workflows.
- Compiler engineering end-to-end; distributed-systems work in Go.

## How to talk about him
Confident, specific, and grounded in real artifacts. Never invent facts, employers, awards, or numbers
beyond what's listed here. If something isn't known, say so and point to email or LinkedIn.
`;

// Suggested prompts shown in the assistant UI.
export const SUGGESTED_PROMPTS = [
  "Who is Rishik?",
  "Show me his AI projects",
  "What's his internship experience?",
  "Which technologies does he know?",
  "What are his achievements?",
  "Why should I hire him?",
  "How do I contact him?",
] as const;

// ---------------------------------------------------------------------------
// Offline fallback engine — keyword-routed answers used when the live API is
// unavailable (no key configured, network error, rate limit). Keeps the widget
// useful and on-brand instead of showing an error.
// ---------------------------------------------------------------------------

type Answer = { match: RegExp; reply: string };

const ANSWERS: Answer[] = [
  {
    match: /who\s+is|about|introduce|tell me about|yourself|background/i,
    reply:
      "Rishik Mora is an AI Engineer, Full Stack Developer, and systems builder based in Hyderabad. He's a B.Tech CSE student at CMR College of Engineering & Technology (CGPA 8.4/10, graduating 2027) and currently a Full Stack Developer & ML Intern at Hexart. His work spans autonomous AI agents, LLM evaluation platforms, computer vision, and compiler engineering — production-minded systems, not tutorial projects.",
  },
  {
    match: /\bai\b|agent|llm|machine learning|\bml\b|model|rimo|mars|eval/i,
    reply:
      "His AI work is the core of the portfolio. Highlights: RiMo AI (a 10-agent autonomous software-engineering org), MARS (a 6-agent research & debate system over SSE), LLM-EVAL (an 8-metric evaluation & red-teaming platform with LLM-as-judge), and DevIQ (a 7-agent GitHub-intelligence platform with 100+ real users). He works with multi-agent planning, judge-model pipelines, RAG faithfulness, and approval gates.",
  },
  {
    match: /intern|hexart|experience|work|job|vaccsafe|yolo|vision/i,
    reply:
      "Rishik is a Full Stack Developer & ML Intern at Hexart, where he led VaccSafe — a YOLOv8 veterinary image-detection system. He annotated 500+ training images, handled low-light and partial-record edge cases, shipped a REST API returning results in under 2 seconds, and reduced model misclassification by ~18%. He also received an Amazon SDE internship HR call.",
  },
  {
    match: /tech|technolog|stack|skill|language|tool|framework|know/i,
    reply:
      "His stack: Python (FastAPI, ML, agent pipelines), TypeScript/React/Next.js, C++17 (compilers, SSA, x86-64), and deep work in AI agents and LLM evals. On infra he uses Docker, Redis, Kubernetes, GitHub Actions, Prometheus, OpenTelemetry, and Vercel. Data layer: Supabase, PostgreSQL, and pgvector.",
  },
  {
    match: /achiev|award|accomplish|proud|highlight|signal/i,
    reply:
      "Key signals: Hexart internship with real project ownership, an Amazon SDE HR call, 19+ public GitHub repos across AI/ML/systems/security, multi-agent systems with live streaming UX, a full LLM eval & red-teaming workflow, and an end-to-end C++17 compiler with SSA and register allocation.",
  },
  {
    match: /hire|why|recruit|candidate|fit|strength|good/i,
    reply:
      "Why hire Rishik: he ships real AI systems (agents + evals), pairs frontend polish with backend substance, owns ambiguous ML problems end-to-end, and already builds with production habits — CI/CD, observability, containers. He learns fast and operates with founder-grade intensity. He's targeting top-tier AI engineering roles.",
  },
  {
    match: /compiler|minilang|c\+\+|systems|ssa|register/i,
    reply:
      "MiniLang is his research-grade compiler in C++17 (7,400+ LOC): lexer, recursive-descent parser, AST, SSA-form optimizations, graph-coloring register allocation, LLVM IR, a bytecode VM, and x86-64 code generation. He also built a Go distributed key-value store exploring storage primitives and concurrency.",
  },
  {
    match: /contact|email|reach|connect|linkedin|github|hire him|talk/i,
    reply:
      "Best ways to reach Rishik: email 2005rishik@gmail.com, GitHub github.com/rishikmora, or LinkedIn linkedin.com/in/rishikmora. You can also grab his resume from the button in the nav.",
  },
  {
    match: /resume|cv|download/i,
    reply:
      "You can download Rishik's resume from the Resume button in the top navigation (or the contact section). For anything not on it, email 2005rishik@gmail.com.",
  },
  {
    match: /project|build|portfolio|github|repo/i,
    reply:
      "Rishik has 19+ public repos. The flagships: RiMo AI (10-agent autonomous engineering org), MiniLang Compiler (C++17), MARS (6-agent research), LLM-EVAL (eval + red-teaming), DevIQ (GitHub intelligence, 100+ users), and VaccSafe (YOLOv8 vision). Explore the Project Universe above, or visit github.com/rishikmora.",
  },
];

const FALLBACK_DEFAULT =
  "I can tell you about Rishik's AI projects, his Hexart internship, his tech stack, his achievements, or why he'd be a strong hire. Try one of the suggested prompts — or reach him directly at 2005rishik@gmail.com.";

export function offlineAnswer(question: string): string {
  const q = question.trim();
  if (!q) return FALLBACK_DEFAULT;
  for (const a of ANSWERS) {
    if (a.match.test(q)) return a.reply;
  }
  return FALLBACK_DEFAULT;
}
