import {
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Gavel,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Journey", href: "#timeline" },
  { label: "Hire", href: "#why-hire" },
  { label: "Contact", href: "#contact" },
];

export const heroSignals = [
  "19 public GitHub repos",
  "LLM evals + agents",
  "YOLOv8 computer vision",
  "Full stack systems",
];

export const skills = [
  {
    name: "Python",
    category: "AI / Backend",
    level: 94,
    color: "#C7FF3D",
    summary: "FastAPI services, ML workflows, LLM evaluation, agent pipelines, and production automation.",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    level: 91,
    color: "#22E0E8",
    summary: "React interfaces, streaming state, typed product surfaces, and high-polish dashboard UX.",
  },
  {
    name: "C++17",
    category: "Systems",
    level: 88,
    color: "#FF4D2E",
    summary: "Compiler engineering with lexers, parsers, SSA, optimization passes, and x86-64 generation.",
  },
  {
    name: "FastAPI",
    category: "Backend",
    level: 90,
    color: "#0FA396",
    summary: "Typed APIs for inference, SSE streams, async services, and AI orchestration backends.",
  },
  {
    name: "AI Agents",
    category: "Intelligence",
    level: 93,
    color: "#FF2E93",
    summary: "Multi-agent planning, debate, reviewer loops, confidence scoring, and human approval gates.",
  },
  {
    name: "LLM Evals",
    category: "Quality",
    level: 92,
    color: "#FFC53D",
    summary: "Judge-model pipelines, adversarial red-teaming, RAG faithfulness, metrics, and regression gates.",
  },
  {
    name: "Supabase",
    category: "Platform",
    level: 86,
    color: "#7A3CF0",
    summary: "Auth-ready product storage, persisted AI reports, dashboards, and deployable app backends.",
  },
  {
    name: "Infra",
    category: "Delivery",
    level: 87,
    color: "#FF8A3D",
    summary: "Docker, Redis, GitHub Actions, Prometheus, OpenTelemetry, CI/CD, and Vercel deployment.",
  },
];

/** Palette slot for a diagram stage — maps to the pop-* Tailwind colours. */
export type ArchTone = "coral" | "cyan" | "lime" | "marigold" | "pink" | "violet";

/**
 * One left-to-right stage of a system design diagram. Rendered as real text
 * rather than an exported image so the diagrams stay searchable, translatable,
 * legible at any zoom, and readable by screen readers.
 */
export type ArchLayer = {
  stage: string;
  tone: ArchTone;
  nodes: string[];
};

export type Architecture = {
  /** One-line framing of the data path, shown above the diagram. */
  summary: string;
  layers: ArchLayer[];
};

type Project = {
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  architecture: Architecture;
  metric: string;
  color: string;
  accent: string;
  repoUrl?: string;
  liveUrl?: string;
  // Optional demo clip for the 3D project monitor (project-universe-scene.tsx).
  // Drop the file in public/videos/ and point this at it, e.g. "/videos/rimo-ai.mp4".
  videoUrl?: string;
};

export const projects: Project[] = [
  {
    title: "RiMo AI",
    tagline: "Autonomous AI software engineering company",
    description:
      "A ten-agent engineering org that plans, builds, reviews, tests, secures, and ships software with memory, GitHub integration, approval gates, and an operations dashboard.",
    stack: ["Python", "FastAPI", "Next.js", "Postgres", "Redis", "Docker"],
    architecture: {
      summary: "A task brief enters the console, fans out across the agent mesh, and only ships once an approval gate clears.",
      layers: [
        { stage: "Intake", tone: "coral", nodes: ["Next.js console", "Task brief"] },
        { stage: "Orchestration", tone: "marigold", nodes: ["FastAPI orchestrator", "Approval gates"] },
        { stage: "Agent mesh", tone: "violet", nodes: ["Planner", "Builder", "Reviewer", "Tester", "Security"] },
        { stage: "State", tone: "cyan", nodes: ["Postgres memory", "Redis queue"] },
        { stage: "Delivery", tone: "lime", nodes: ["GitHub integration", "Ops dashboard", "Docker runtime"] },
      ],
    },
    metric: "10 Agents",
    color: "#FF4D2E",
    accent: "#FFC53D",
    repoUrl: "https://github.com/rishikmora/RiMo---An-autonomous-AI-software",
  },
  {
    title: "MiniLang Compiler",
    tagline: "Research-grade compiler in C++17",
    description:
      "A full compiler pipeline with lexer, recursive-descent parser, AST, SSA optimizations, graph-coloring register allocation, LLVM IR, bytecode VM, and x86-64 output.",
    stack: ["C++17", "SSA", "x86-64", "LLVM IR", "CI/CD"],
    architecture: {
      summary: "A classic three-stage compiler: source is lowered to SSA, optimized, register-allocated, then emitted to three separate targets.",
      layers: [
        { stage: "Front end", tone: "cyan", nodes: ["Source (.mini)", "Lexer", "Recursive-descent parser"] },
        { stage: "Middle end", tone: "violet", nodes: ["AST", "SSA construction", "Optimization passes"] },
        { stage: "Back end", tone: "marigold", nodes: ["Graph-colouring regalloc", "Instruction selection"] },
        { stage: "Targets", tone: "coral", nodes: ["LLVM IR", "Bytecode VM", "x86-64"] },
      ],
    },
    metric: "Systems",
    color: "#22E0E8",
    accent: "#FF4D2E",
    repoUrl: "https://github.com/rishikmora/Compiler-for-mini-language",
  },
  {
    title: "MARS Research",
    tagline: "Six-agent research and debate system",
    description:
      "A real-time research assistant where planner, dual researchers, critic, skeptic, and synthesizer agents debate through SSE streams and surface confidence scores.",
    stack: ["React", "TypeScript", "FastAPI", "Python", "SSE"],
    architecture: {
      summary: "Six agents argue over a question in parallel; the debate is streamed to the client token-by-token over SSE rather than batched.",
      layers: [
        { stage: "Client", tone: "pink", nodes: ["React + TypeScript UI", "SSE subscriber"] },
        { stage: "Gateway", tone: "coral", nodes: ["FastAPI stream server"] },
        { stage: "Debate mesh", tone: "violet", nodes: ["Planner", "Researcher A", "Researcher B", "Critic", "Skeptic"] },
        { stage: "Resolution", tone: "lime", nodes: ["Synthesizer", "Confidence scores"] },
      ],
    },
    metric: "6 Agents",
    color: "#FF2E93",
    accent: "#FF4D2E",
    repoUrl: "https://github.com/rishikmora/multi-agent-research-assistant",
  },
  {
    title: "LLM-EVAL",
    tagline: "Evaluation and red-teaming framework",
    description:
      "An eval platform for adversarial prompts, LLM-as-judge scoring, eight quality metrics, MLflow tracking, Streamlit dashboards, tests, and regression alerts.",
    stack: ["Python", "FastAPI", "Celery", "Redis", "FAISS", "MLflow"],
    architecture: {
      summary: "Eval suites are queued to Celery workers, scored by an LLM judge across eight metrics, and tracked in MLflow so regressions alert on the next run.",
      layers: [
        { stage: "Inputs", tone: "marigold", nodes: ["Prompt suites", "Adversarial set"] },
        { stage: "Queue", tone: "coral", nodes: ["FastAPI API", "Celery workers", "Redis broker"] },
        { stage: "Scoring", tone: "violet", nodes: ["LLM-as-judge", "8 quality metrics", "FAISS retrieval"] },
        { stage: "Reporting", tone: "lime", nodes: ["MLflow tracking", "Streamlit dashboard", "Regression alerts"] },
      ],
    },
    metric: "8 Metrics",
    color: "#FFC53D",
    accent: "#FF2E93",
    repoUrl: "https://github.com/rishikmora/LLM-EVAL",
  },
  {
    title: "DevIQ Analyzer",
    tagline: "GitHub developer intelligence platform",
    description:
      "A seven-agent platform that analyzes GitHub profiles across architecture, code quality, security, career readiness, resume bullets, and interview questions.",
    stack: ["JavaScript", "Node.js", "Express", "Supabase", "Chart.js"],
    architecture: {
      summary: "A GitHub profile is crawled once, then scored in parallel by seven specialist agents whose findings are persisted and charted.",
      layers: [
        { stage: "Input", tone: "coral", nodes: ["GitHub profile", "Repo crawler"] },
        { stage: "Service", tone: "marigold", nodes: ["Express API", "Rate-limit cache"] },
        { stage: "Agents", tone: "violet", nodes: ["Architecture", "Code quality", "Security", "Career readiness", "Resume bullets", "Interview prep"] },
        { stage: "Output", tone: "cyan", nodes: ["Supabase store", "Chart.js report"] },
      ],
    },
    metric: "7 Agents",
    color: "#FF8A3D",
    accent: "#C7FF3D",
    repoUrl: "https://github.com/rishikmora/Github-Analyzer",
    liveUrl: "https://github-analyzer-orpin-three.vercel.app",
  },
  {
    title: "VaccSafe",
    tagline: "YOLOv8 veterinary image detection",
    description:
      "A Hexart internship build integrating annotated training data, YOLOv8 inference, full stack workflows, and a REST API returning image results in under two seconds.",
    stack: ["YOLOv8", "Computer Vision", "REST API", "React", "FastAPI"],
    architecture: {
      summary: "An offline training loop produces the weights; the serving path keeps upload-to-detection under two seconds end to end.",
      layers: [
        { stage: "Data", tone: "lime", nodes: ["500+ annotated images", "Augmentation"] },
        { stage: "Training", tone: "violet", nodes: ["YOLOv8 training", "Weight checkpoints"] },
        { stage: "Serving", tone: "coral", nodes: ["FastAPI REST", "Inference under 2s"] },
        { stage: "Client", tone: "cyan", nodes: ["React upload UI", "Detection overlay"] },
      ],
    },
    metric: "500+ Images",
    color: "#C7FF3D",
    accent: "#FF4D2E",
  },
  {
    title: "IPL Auction",
    tagline: "Cricket auction strategy interface",
    description:
      "A deployed IPL auction experience from the public GitHub portfolio, built as a fast web interface for player comparison and franchise-style decision making.",
    stack: ["HTML", "JavaScript", "Vercel", "Sports Analytics"],
    architecture: {
      summary: "Fully client-side: the player dataset ships with the bundle, so auction state and budget maths run locally with no backend round trip.",
      layers: [
        { stage: "Data", tone: "marigold", nodes: ["Player dataset", "Role and rating index"] },
        { stage: "Client", tone: "coral", nodes: ["HTML + JavaScript UI", "Comparison engine"] },
        { stage: "Auction loop", tone: "pink", nodes: ["Bid state", "Franchise budget", "Squad constraints"] },
        { stage: "Delivery", tone: "lime", nodes: ["Vercel static hosting"] },
      ],
    },
    metric: "Live Demo",
    color: "#FFC53D",
    accent: "#FF8A3D",
    repoUrl: "https://github.com/rishikmora/IPL-AUCTION",
    liveUrl: "https://ipl-auction-rho-ten.vercel.app",
  },
  {
    title: "Distributed KV",
    tagline: "Distributed systems engineering lab",
    description:
      "A Go-based distributed key-value store project showing systems thinking across storage primitives, reliability concerns, and backend architecture.",
    stack: ["Go", "Distributed Systems", "Storage", "Concurrency"],
    architecture: {
      summary: "Keys are hashed to a node, written through a log-structured engine, and replicated so a single node loss does not lose data.",
      layers: [
        { stage: "Client", tone: "cyan", nodes: ["Go client", "Get / Put / Delete API"] },
        { stage: "Coordination", tone: "coral", nodes: ["Coordinator", "Consistent hashing"] },
        { stage: "Nodes", tone: "violet", nodes: ["Node A", "Node B", "Node C"] },
        { stage: "Storage", tone: "lime", nodes: ["Log-structured store", "Replication", "Compaction"] },
      ],
    },
    metric: "Go Systems",
    color: "#FF4D2E",
    accent: "#FFC53D",
    repoUrl: "https://github.com/rishikmora/Distributed-Key-Value-Store",
  },
];

export const githubRepos = [
  { name: "RiMo Autonomous AI Software", href: "https://github.com/rishikmora/RiMo---An-autonomous-AI-software", language: "Python", signal: "AI agents" },
  { name: "RishFX Studio", href: "https://github.com/rishikmora/RishFX-Studio", language: "JavaScript", signal: "creative tooling" },
  { name: "IPL Auction", href: "https://github.com/rishikmora/IPL-AUCTION", language: "HTML", signal: "live demo" },
  { name: "AI Mock Interview", href: "https://github.com/rishikmora/AI-Mock-Interview", language: "HTML", signal: "career AI" },
  { name: "MiniLang Compiler", href: "https://github.com/rishikmora/Compiler-for-mini-language", language: "C++", signal: "systems" },
  { name: "GitHub Analyzer", href: "https://github.com/rishikmora/Github-Analyzer", language: "JavaScript", signal: "dev intelligence" },
  { name: "LLM-EVAL", href: "https://github.com/rishikmora/LLM-EVAL", language: "Python", signal: "eval ops" },
  { name: "Threat Intel Platform", href: "https://github.com/rishikmora/threat-intel-platform", language: "Python", signal: "security" },
  { name: "MARS Research Assistant", href: "https://github.com/rishikmora/multi-agent-research-assistant", language: "Python", signal: "multi-agent" },
  { name: "Skin Disease Predictor", href: "https://github.com/rishikmora/Skin_Disease_predictor", language: "Python", signal: "medical AI" },
  { name: "Perovskite Bandgap Predictor", href: "https://github.com/rishikmora/Perovskite-Materials-Bandgap-Predictor", language: "Python", signal: "materials ML" },
  { name: "Google Workshop CMRCET", href: "https://github.com/rishikmora/Google_Workshop_CMRCET", language: "TypeScript", signal: "workshop" },
  { name: "AlgoLens", href: "https://github.com/rishikmora/AlgoLens", language: "HTML", signal: "algorithms" },
  { name: "IPL Player Predictor", href: "https://github.com/rishikmora/IPL-player-to-player-predictor", language: "HTML", signal: "sports ML" },
  { name: "Fulfillment System", href: "https://github.com/rishikmora/Fullfillment-system", language: "Python", signal: "backend ops" },
  { name: "Aura Calculator", href: "https://github.com/rishikmora/Aura-Calculator", language: "HTML", signal: "interface" },
  { name: "MeshWave", href: "https://github.com/rishikmora/MeshWave", language: "Dart", signal: "mobile" },
  { name: "Profile README", href: "https://github.com/rishikmora/rishikmora", language: "Markdown", signal: "identity" },
  { name: "Distributed Key-Value Store", href: "https://github.com/rishikmora/Distributed-Key-Value-Store", language: "Go", signal: "distributed systems" },
];

export const journey = [
  {
    stage: "Student",
    title: "CMR College of Engineering and Technology",
    description: "B.Tech in Computer Science and Engineering, CGPA 8.4/10.0, building toward a May 2027 graduation.",
  },
  {
    stage: "Developer",
    title: "Full stack and systems foundation",
    description: "Built across React, Node, FastAPI, Python, C++17, SQL, and GitHub Actions while sharpening DSA, OOP, and system design.",
  },
  {
    stage: "Intern",
    title: "Hexart full stack developer and ML intern",
    description: "Worked on VaccSafe, a YOLOv8 veterinary image classification system integrating ML, backend APIs, and frontend workflows.",
  },
  {
    stage: "Delivery Owner",
    title: "Computer vision delivery owner",
    description: "Annotated 500+ training images, handled low-light and partial-record edge cases, and helped reduce model misclassification by about 18%.",
  },
  {
    stage: "AI Builder",
    title: "LLM systems and agent platforms",
    description: "Shipped multi-agent research, developer intelligence, autonomous software engineering, and LLM evaluation projects.",
  },
  {
    stage: "Future Founder",
    title: "AI-native product ambition",
    description: "Aiming to turn engineering taste, autonomous agents, and reliable eval loops into company-scale products.",
  },
];

export const achievements = [
  {
    title: "CMRCET MUN 2026",
    description:
      "Head of the Organising Committee — led a 60-person team and 300+ delegates while controlling all on-ground operations.",
    icon: Gavel,
    color: "#22E0E8",
  },
  {
    title: "Hexart Internship",
    description: "Full Stack Developer and ML Intern, owning VaccSafe end-to-end from November 2025 onward.",
    icon: BriefcaseBusiness,
    color: "#FF4D2E",
  },
  {
    title: "CMR CSE",
    description: "B.Tech CSE student with 8.4/10.0 CGPA and a systems-heavy project portfolio.",
    icon: GraduationCap,
    color: "#FFC53D",
  },
  {
    title: "Multi-Agent Systems",
    description: "Built six-agent research and seven-agent developer intelligence systems with live streaming UX.",
    icon: Users,
    color: "#C7FF3D",
  },
  {
    title: "LLM Evaluation",
    description: "Created eval and red-teaming workflows across faithfulness, relevance, toxicity, bias, ASR, latency, tokens, and precision.",
    icon: ShieldCheck,
    color: "#FF2E93",
  },
  {
    title: "Compiler Engineering",
    description: "Implemented a C++17 compiler pipeline with SSA, register allocation, LLVM IR, bytecode, and native code generation.",
    icon: Code2,
    color: "#22E0E8",
  },
  {
    title: "GitHub Portfolio",
    description: "Maintains 19 public repositories across AI agents, ML, systems, security, mobile, and full stack apps.",
    icon: Github,
    color: "#FF8A3D",
  },
];

export const dashboardMetrics = [
  { label: "Public GitHub Repos", value: 19, suffix: "", tone: "#FF4D2E" },
  { label: "VaccSafe Training Images", value: 500, suffix: "+", tone: "#C7FF3D" },
  { label: "Model Error Reduction", value: 18, suffix: "%", tone: "#FFC53D" },
  { label: "DevIQ Real Users", value: 100, suffix: "+", tone: "#FFC53D" },
];

export const signalPanels = [
  { label: "LLM Quality", value: "8 eval metrics", icon: BrainCircuit },
  { label: "Backend", value: "Under 2s CV API", icon: Code2 },
  { label: "Automation", value: "10 RiMo agents", icon: Bot },
  { label: "Launch", value: "Vercel + Docker ready", icon: Sparkles },
];

export const pipelineSignals = [
  "LLM evaluation",
  "Multi-agent debate",
  "YOLOv8 inference",
  "Compiler optimization",
];

export const testimonials = [
  {
    name: "Engineering Signal",
    role: "Systems + AI Portfolio",
    quote:
      "Rishik's work moves beyond tutorial projects: compilers, eval platforms, AI agents, and production-minded dashboards all point to real engineering range.",
  },
  {
    name: "Builder Signal",
    role: "Full Stack Execution",
    quote:
      "He pairs frontend polish with backend substance, using APIs, streaming interfaces, CI/CD, and data persistence as part of the core product story.",
  },
  {
    name: "Ownership Signal",
    role: "Hexart · VaccSafe",
    quote:
      "The strongest pattern is ownership: ambiguous ML work, edge-case data, API delivery, and product presentation brought into one coherent system.",
  },
];

export const contactLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rishikmora",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/rishikmora",
    icon: Github,
  },
  {
    label: "Email",
    href: "mailto:2005rishik@gmail.com",
    icon: Mail,
  },
];

export const resumeHighlights = [
  "B.Tech CSE at CMR College of Engineering and Technology",
  "Hexart Full Stack Developer and ML Intern (VaccSafe owner)",
  "VaccSafe YOLOv8 system with 500+ annotated images and under-2s API responses",
  "MiniLang Compiler, MARS, LLM-EVAL, DevIQ, RiMo, and distributed systems projects",
];
