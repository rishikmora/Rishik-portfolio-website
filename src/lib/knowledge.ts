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
    "Full Stack Developer & ML Intern at Hexart, where he owns VaccSafe — a YOLOv8 veterinary image-detection system.",
  ambition:
    "Targeting a top-tier AI engineering role and building toward founding an AI-native product company.",
} as const;

export const RESUME_URL = "/rishik-mora-resume.pdf";

// Compact, factual knowledge the assistant is allowed to draw from.
export const KNOWLEDGE_BASE = `
# Rishik Mora — Complete Profile

## Identity & Contact
- AI Engineer, Full Stack Developer, and systems builder based in Hyderabad, India.
- Email: 2005rishik@gmail.com · Phone: +91-8686242321
- GitHub: github.com/rishikmora · LinkedIn: linkedin.com/in/rishikmora · LeetCode: leetcode.com/rishikmora

## Education
- B.Tech in Computer Science & Engineering at CMR College of Engineering & Technology, Hyderabad.
  CGPA 8.4/10.0. Expected graduation May 2027.
- Narayana Junior College (Intermediate, MPC stream): 92.6%, 2021–2023.

## Current Experience
- Hexart — Full Stack Developer & ML Intern (Nov 2025 – Present), Hyderabad.
  Owns VaccSafe, a YOLOv8-based dog-vaccination / veterinary image classification system.
  - Built VaccSafe integrating ML, backend APIs, and frontend components.
  - Annotated 500+ training images; resolved edge cases (partial records, low-light photos),
    reducing model misclassification rate by ~18%.
  - Engineered a REST API accepting image uploads, returning YOLOv8 inference in under 2s avg,
    integrated into veterinary management workflows.

## Flagship Projects (with specifics)

1. MiniLang Compiler (Feb 2025) — C++17, SSA, x86-64, LLVM IR, GitHub Actions.
   Repo: github.com/rishikmora/Compiler-for-mini-language
   - Full compiler from scratch: hand-written lexer, recursive-descent parser, AST supporting
     functions, arrays, and control flow.
   - SSA optimization passes (constant propagation, dead-code elimination, copy propagation);
     emits x86-64 assembly via a graph-coloring register allocator.
   - Cut build time ~40% via parallel module compilation (std::thread); automated correctness
     testing with GitHub Actions CI/CD.

2. Multi-Agent Research Assistant / MARS (Nov 2024) — React, TypeScript, FastAPI, Python, SSE.
   Repo: github.com/rishikmora/multi-agent-research-assistant
   - 6-agent pipeline: Planner → dual Researchers → Critic/Skeptic → Synthesizer. Reduces
     hallucinations through structured agent debate.
   - Streams all agent outputs via SSE with p95 latency under 800ms; exposes per-agent
     confidence scores in the React UI to surface hallucination risk.

3. LLM Evaluation Framework / LLM-EVAL (Dec 2024) — Python, FastAPI, Celery, Redis, FAISS,
   MLflow, Docker. Repo: github.com/rishikmora/LLM-EVAL
   - Production-grade LLM eval platform; judge-model pipeline scoring outputs across 8 dimensions
     including factual accuracy, RAG faithfulness, and adversarial robustness.
   - Parallelized benchmark jobs across 7 Celery + Redis workers; Dockerized for one-command
     local and CI deployment.
   - GitHub Actions CI/CD with nightly regression tests; Prometheus health monitoring.

4. DevIQ — GitHub Analyzer (Apr 2025) — JavaScript, Node.js, Express, Supabase, multi-LLM APIs.
   Live: github-analyzer-orpin-three.vercel.app
   - 7 parallel AI agents analyzing GitHub profiles across code quality, security, architecture,
     and career readiness. Deployed on Vercel, 100+ real users, avg analysis under 30s.
   - Unified Anthropic, OpenAI, Gemini, and Groq behind a server-side Node.js proxy; persists
     reports in Supabase; 8-tab dashboard with radar charts.

5. RiMo AI — an ambitious autonomous AI software-engineering system: multiple specialized agents
   that plan, build, review, test, and ship software with memory and human approval gates.
   (Active build; Python/FastAPI backend, Next.js frontend.)

## Skills
- Languages: C++17, Python, JavaScript (ES6+), TypeScript, Java, SQL.
- Frameworks: React.js, FastAPI, Node.js, Express.js, Celery, Streamlit, YOLOv8.
- AI/ML: LLM Evaluation, Multi-Agent Systems, RAG, Computer Vision, FAISS, ChromaDB, MLflow.
- Infra & Tools: Docker, Redis, GitHub Actions (CI/CD), Prometheus, OpenTelemetry, Supabase,
  REST APIs, Git.
- CS Concepts: Data Structures & Algorithms, Distributed Systems, System Design, Multithreading, OOP.

## Strengths & Working Style
- Ships production-minded systems (CI/CD, containers, observability), not tutorial projects.
- Pairs frontend polish with backend substance; owns ambiguous ML problems end-to-end.
- Learns fast, works with founder-grade intensity, strong systems-thinking range
  (compilers → distributed systems → agents → evals).

## Career Goals
- Targeting top-tier AI engineering roles and internships.
- Long-term: building toward an AI-native product company.

## How to answer
- Use ONLY the facts above. Never invent employers, awards, metrics, dates, or projects.
- If a detail isn't here (e.g. exact salary expectations, availability dates, personal life),
  say it isn't specified and suggest emailing 2005rishik@gmail.com.
- Be specific and grounded; cite real numbers from above when relevant.
`;

// Suggested prompts shown in the assistant UI.
export const SUGGESTED_PROMPTS = [
  "Who is Rishik?",
  "Tell me about the MiniLang compiler",
  "What's his internship experience?",
  "Explain his LLM evaluation work",
  "What's his education background?",
  "Which technologies does he know?",
  "Why should I hire him?",
  "Is he available for roles?",
  "How do I contact him?",
] as const;

// ---------------------------------------------------------------------------
// Offline fallback engine — used when the live API is unavailable (no key
// configured, network error, rate limit). Uses weighted keyword scoring so it
// handles a wide range of phrasings and picks the best-matching answer.
// ---------------------------------------------------------------------------

type Topic = {
  id: string;
  keywords: string[]; // any-match terms
  reply: string;
};

const TOPICS: Topic[] = [
  {
    id: "intro",
    keywords: ["who is", "who's rishik", "introduce", "yourself", "your background", "his bio", "biography", "overview", "in short", "elevator"],
    reply:
      "Rishik Mora is an AI Engineer, Full Stack Developer, and systems builder based in Hyderabad. He's a B.Tech CSE student at CMR College of Engineering & Technology (CGPA 8.4/10, graduating May 2027) and currently a Full Stack Developer & ML Intern at Hexart. His work spans autonomous AI agents, LLM evaluation, computer vision, and compiler engineering — production-minded systems, not tutorial projects.",
  },
  {
    id: "education",
    keywords: ["education", "college", "university", "degree", "study", "cgpa", "gpa", "school", "cmr", "graduate", "graduation", "b.tech", "btech", "narayana", "intermediate", "marks", "academic"],
    reply:
      "Rishik is pursuing a B.Tech in Computer Science & Engineering at CMR College of Engineering & Technology, Hyderabad, with a CGPA of 8.4/10.0, graduating May 2027. Before that, he did his Intermediate (MPC) at Narayana Junior College and scored 92.6%.",
  },
  {
    id: "experience",
    keywords: ["intern", "internship", "hexart", "experience", "work", "job", "employment", "current role", "company", "working"],
    reply:
      "Rishik is a Full Stack Developer & ML Intern at Hexart (since Nov 2025), where he owns VaccSafe. He annotated 500+ training images, handled low-light and partial-record edge cases, cut model misclassification by ~18%, and shipped a REST API returning YOLOv8 inference in under 2 seconds — integrated into veterinary management workflows.",
  },
  {
    id: "vaccsafe",
    keywords: ["vaccsafe", "yolo", "yolov8", "vision", "computer vision", "image", "detection", "veterinary", "dog", "vaccination", "cv"],
    reply:
      "VaccSafe is Rishik's Hexart project: a YOLOv8-based veterinary image classification system for dog vaccination records, integrating ML, backend, and frontend. He annotated 500+ images, resolved edge cases like partial records and low-light photos (cutting misclassification ~18%), and built a REST API returning inference results in under 2 seconds.",
  },
  {
    id: "compiler",
    keywords: ["compiler", "minilang", "c++", "cpp", "ssa", "register", "x86", "llvm", "lexer", "parser", "assembly", "low level", "low-level"],
    reply:
      "MiniLang is Rishik's from-scratch compiler in C++17: a hand-written lexer, recursive-descent parser, and AST supporting functions, arrays, and control flow. It runs SSA optimization passes (constant propagation, DCE, copy propagation) and emits x86-64 assembly via a graph-coloring register allocator. He cut build time ~40% with parallel module compilation and automated correctness tests in GitHub Actions.",
  },
  {
    id: "mars",
    keywords: ["mars", "multi-agent", "multi agent", "research assistant", "agents", "debate", "planner", "synthesizer", "sse", "hallucination"],
    reply:
      "The Multi-Agent Research Assistant (MARS) is a 6-agent pipeline — Planner → dual Researchers → Critic/Skeptic → Synthesizer — that reduces hallucinations through structured agent debate. It streams every agent's output via SSE with p95 latency under 800ms and surfaces per-agent confidence scores in a React UI. Built with React, TypeScript, FastAPI, and Python.",
  },
  {
    id: "llmeval",
    keywords: ["llm eval", "llm-eval", "evaluation", "eval", "judge", "red team", "red-team", "adversarial", "rag", "faithfulness", "mlflow", "celery", "benchmark", "metrics"],
    reply:
      "LLM-EVAL is Rishik's production-grade LLM evaluation platform. A judge-model pipeline scores outputs across 8 dimensions including factual accuracy, RAG faithfulness, and adversarial robustness. It parallelizes benchmark jobs across 7 Celery + Redis workers, is fully Dockerized for one-command deployment, and runs GitHub Actions CI/CD with nightly regression tests plus Prometheus monitoring.",
  },
  {
    id: "deviq",
    keywords: ["deviq", "dev iq", "analyzer", "github analyzer", "profile", "code quality", "career readiness", "radar", "vercel", "groq", "router", "multi-llm", "users"],
    reply:
      "DevIQ is a GitHub-profile analyzer with 7 parallel AI agents grading code quality, security, architecture, and career readiness. It's deployed on Vercel, serves 100+ real users with analysis under 30s, unifies Anthropic/OpenAI/Gemini/Groq behind a Node.js proxy, persists reports in Supabase, and ships an 8-tab dashboard with radar charts.",
  },
  {
    id: "rimo",
    keywords: ["rimo", "autonomous", "software company", "software engineering", "ship software", "approval gate"],
    reply:
      "RiMo AI is Rishik's most ambitious build: an autonomous AI software-engineering system where specialized agents plan, build, review, test, and ship software, with memory and human approval gates. It's an active project with a Python/FastAPI backend and a Next.js frontend.",
  },
  {
    id: "projects",
    keywords: ["project", "projects", "built", "build", "portfolio", "repo", "repositories", "work samples", "showcase", "made"],
    reply:
      "Rishik's flagship projects: MiniLang Compiler (C++17, SSA, x86-64), MARS (6-agent research system over SSE), LLM-EVAL (8-metric evaluation platform), DevIQ (GitHub analyzer, 100+ users), RiMo AI (autonomous software engineering), and VaccSafe (YOLOv8 computer vision). Explore the Project Universe above, try the live demos, or visit github.com/rishikmora.",
  },
  {
    id: "skills",
    keywords: ["tech", "technolog", "stack", "skill", "language", "languages", "tool", "tools", "framework", "frameworks", "know", "proficient", "expertise", "programming"],
    reply:
      "Languages: C++17, Python, JavaScript (ES6+), TypeScript, Java, SQL. Frameworks: React, FastAPI, Node.js, Express, Celery, Streamlit, YOLOv8. AI/ML: LLM evaluation, multi-agent systems, RAG, computer vision, FAISS, ChromaDB, MLflow. Infra: Docker, Redis, GitHub Actions, Prometheus, OpenTelemetry, Supabase. Plus strong CS fundamentals — DSA, distributed systems, system design, multithreading, OOP.",
  },
  {
    id: "ai-ml",
    keywords: ["ai", "ml", "machine learning", "artificial intelligence", "llm", "model", "deep learning", "neural", "agentic"],
    reply:
      "AI/ML is the core of Rishik's work. He builds multi-agent systems (planning, debate, reviewer loops), LLM evaluation and red-teaming pipelines (judge models, RAG faithfulness, adversarial robustness), RAG systems with FAISS/ChromaDB, and computer vision with YOLOv8. Highlights: MARS, LLM-EVAL, DevIQ, and RiMo AI.",
  },
  {
    id: "backend",
    keywords: ["backend", "back-end", "api", "fastapi", "server", "database", "sql", "postgres", "supabase", "redis", "microservice"],
    reply:
      "On the backend, Rishik works in Python/FastAPI and Node.js/Express, with Postgres/Supabase for data, Redis + Celery for async/parallel jobs, and Docker for deployment. He builds REST APIs (like VaccSafe's sub-2s inference endpoint) and streaming SSE interfaces, with CI/CD and Prometheus observability baked in.",
  },
  {
    id: "frontend",
    keywords: ["frontend", "front-end", "react", "ui", "ux", "next", "nextjs", "typescript", "design", "interface", "web"],
    reply:
      "On the frontend, Rishik works in React, Next.js, and TypeScript — building typed, polished product surfaces like streaming agent UIs, radar-chart dashboards, and this cinematic 3D portfolio itself (React Three Fiber, Framer Motion). He pairs that polish with real backend substance.",
  },
  {
    id: "dsa",
    keywords: ["dsa", "data structure", "algorithm", "leetcode", "competitive", "problem solving", "system design", "distributed", "multithreading", "concurrency", "oop"],
    reply:
      "Rishik's CS fundamentals are strong: Data Structures & Algorithms, Distributed Systems, System Design, Multithreading, and OOP. He practices on LeetCode (leetcode.com/rishikmora), and his compiler and concurrent-systems work show that depth in practice.",
  },
  {
    id: "achievements",
    keywords: ["achiev", "award", "accomplish", "proud", "highlight", "signal", "recognition", "impact"],
    reply:
      "Key signals: a Hexart internship with real ownership of VaccSafe (~18% misclassification reduction, sub-2s API), DevIQ serving 100+ real users in production, a from-scratch C++17 compiler with SSA and register allocation, and multi-agent systems with live streaming and confidence scoring. He also scored 92.6% in Intermediate and holds a 8.4 CGPA.",
  },
  {
    id: "hire",
    keywords: ["hire", "why", "recruit", "candidate", "fit", "strength", "good", "should i", "reason", "value", "bring", "offer"],
    reply:
      "Why hire Rishik: he ships real AI systems (agents + evals), pairs frontend polish with backend substance, and owns ambiguous ML problems end-to-end — already with production habits like CI/CD, containers, and observability. His range is unusual (compilers → distributed systems → agents → evals), he learns fast, and he operates with founder-grade intensity. He's targeting top-tier AI engineering roles.",
  },
  {
    id: "contact",
    keywords: ["contact", "email", "reach", "connect", "linkedin", "github", "talk", "message", "get in touch", "phone", "call", "leetcode", "social"],
    reply:
      "You can reach Rishik at email 2005rishik@gmail.com or phone +91-8686242321. Online: GitHub github.com/rishikmora, LinkedIn linkedin.com/in/rishikmora, LeetCode leetcode.com/rishikmora. There's also a Resume button in the navigation.",
  },
  {
    id: "resume",
    keywords: ["resume", "cv", "download", "curriculum"],
    reply:
      "You can download Rishik's résumé from the Resume button in the top navigation, the contact section, or right here in this chat. For anything not on it, email 2005rishik@gmail.com.",
  },
  {
    id: "location",
    keywords: ["location", "where", "based", "city", "country", "live", "relocate", "remote", "india", "hyderabad"],
    reply:
      "Rishik is based in Hyderabad, India. For specifics on relocation or remote work, it's best to ask him directly at 2005rishik@gmail.com.",
  },
  {
    id: "availability",
    keywords: ["available", "availability", "start", "when can", "join", "notice", "full time", "full-time", "open to", "looking for"],
    reply:
      "Rishik is open to AI engineering roles and internships (he graduates May 2027, so internships fit especially well alongside his studies). For exact availability and start dates, reach him at 2005rishik@gmail.com.",
  },
  {
    id: "goals",
    keywords: ["goal", "ambition", "future", "aspir", "vision", "dream", "want to", "plan", "founder", "long term", "long-term"],
    reply:
      "Rishik is targeting top-tier AI engineering roles and internships, and long-term he's building toward founding an AI-native product company — turning engineering taste, autonomous agents, and reliable eval loops into company-scale products.",
  },
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "yo", "sup", "greetings", "good morning", "good evening", "howdy"],
    reply:
      "Hey! I'm RiMo AI, Rishik's portfolio assistant. Ask me about his AI projects, his Hexart internship, his tech stack, his education, or why he'd be a strong hire. What would you like to know?",
  },
  {
    id: "thanks",
    keywords: ["thank", "thanks", "appreciate", "great", "awesome", "cool", "nice", "helpful"],
    reply:
      "Glad to help! If you want to take the next step, the fastest path is emailing Rishik at 2005rishik@gmail.com — or explore the projects and live demos above.",
  },
];

const FALLBACK_DEFAULT =
  "I can tell you about Rishik's projects (MiniLang Compiler, MARS, LLM-EVAL, DevIQ, RiMo, VaccSafe), his Hexart internship, his tech stack, his education, his goals, or why he'd be a strong hire. Try one of the suggested prompts — or reach him directly at 2005rishik@gmail.com.";

// Score every topic by how many of its keywords appear; return the best match.
export function offlineAnswer(question: string): string {
  const q = question.trim().toLowerCase();
  if (!q) return FALLBACK_DEFAULT;

  let best: { topic: Topic; score: number } | null = null;
  for (const topic of TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (q.includes(kw)) {
        // Longer, more specific keywords are weighted higher.
        score += kw.length > 6 ? 3 : kw.length > 3 ? 2 : 1;
      }
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { topic, score };
    }
  }

  return best ? best.topic.reply : FALLBACK_DEFAULT;
}
