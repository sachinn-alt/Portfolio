import githubSyncedRaw from "./github-synced.json";

export type ProjectCategory =
  | "AI & Agents"
  | "Systems & Infra"
  | "Full-Stack"
  | "Civic & Applied";

export type DeploymentStatus = "live" | "staged";

export interface PortfolioProject {
  slug: string;
  name: string;
  subdomain: string;
  hostLabel: string;
  cnameTarget: string;
  status: DeploymentStatus;
  featured: boolean;
  year: string;
  category: ProjectCategory;
  tags: string[];
  tagline: string;
  summary: string;
  impactMetric: string;
  architectureHighlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  dnsNote: string;
}

export interface ExperienceItem {
  company: string;
  organizationNote?: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  domain: string;
  code: string;
  items: string[];
}

export interface HonorItem {
  title: string;
  issuer: string;
  detail: string;
}

export type CertificateCategory =
  | "Cloud & AI"
  | "Core CS & ML"
  | "Internships & Hackathons";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: CertificateCategory;
  issued: string;
  credentialId?: string;
  verifyUrl?: string;
  imagePath?: string;
  summary: string;
  skills: string[];
}

export interface HobbyItem {
  id: string;
  title: string;
  code: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export interface HobbyMediaItem {
  id: string;
  type: "photo" | "video";
  src: string;
  title: string;
  location: string;
  capturedDate: string;
  caption: string;
}

export const SITE_PROFILE = {
  name: "Sachin Kumar Singh",
  shortName: "Sachin",
  handle: "sachinn-alt",
  domain: "iamsachin.tech",
  rootUrl: "https://iamsachin.tech",
  headline: "Full-Stack, Distributed Systems & Applied AI Engineer",
  subheadline:
    "B.Tech CSE undergraduate in Kolkata engineering low-latency FastAPI streaming backends, multi-agent verification pipelines, and production React/TypeScript web platforms — each organized cleanly under iamsachin.tech subdomains.",
  location: "Kolkata, India",
  availability: "Open to SWE / Full-Stack / Backend Roles & Internships",
  email: "sachinsingh13112004@gmail.com",
  phone: "+91 7890780220",
  education: {
    institution: "Dr. Sudhir Chandra Sur Institute of Technology & Sports Complex",
    degree: "B.Tech in Computer Science and Engineering",
    period: "Aug 2023 – Jul 2027",
    location: "Kolkata, India",
    coursework: [
      "Data Structures & Algorithms",
      "System Design",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Object-Oriented Programming",
    ],
  },
  links: {
    github: "https://github.com/sachinn-alt",
    linkedin: "https://linkedin.com/in/heyitsachin",
    leetcode: "https://leetcode.com/u/sachinn-alt/",
    email: "mailto:sachinsingh13112004@gmail.com",
  },
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "BharatCares®",
    organizationNote: "in association with IBM SkillsBuild & AICTE",
    role: "Generative AI & Cloud Computing Lead Intern",
    period: "Jun 2026 – Jul 2026",
    location: "Kolkata, India",
    highlights: [
      "Led a 4-member agile engineering team to design, build, and ship OmniPitch AI from concept to live AWS production.",
      "Architected an asynchronous FastAPI backend with Server-Sent Events (SSE), cutting real-time deck compilation latency below 5 seconds with exponential backoff retries.",
      "Containerized microservices with Docker and deployed to AWS App Runner with automated CI/CD and isolated secret management.",
    ],
    stack: ["FastAPI", "Python", "SSE", "Docker", "AWS App Runner", "Groq"],
  },
  {
    company: "EduSkills Foundation®",
    role: "Android Developer Intern",
    period: "Oct 2025 – Nov 2025",
    location: "Remote / Kolkata, India",
    highlights: [
      "Developed modular native Android application features in Kotlin adhering strictly to clean MVVM architectural boundaries.",
      "Integrated RESTful services using Retrofit and Kotlin Coroutines, reducing UI thread blocking by 35% via non-blocking async pipelines.",
      "Optimized localized caching, retry state handling, and runtime memory allocation across diverse Android device profiles.",
    ],
    stack: ["Kotlin", "Android SDK", "MVVM", "Retrofit", "Coroutines"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: "Languages",
    code: "01 // CORE",
    items: ["Python", "TypeScript", "JavaScript (ES6+)", "SQL (PostgreSQL)", "Java", "Kotlin", "C/C++"],
  },
  {
    domain: "Backend & Streaming",
    code: "02 // SYSTEMS",
    items: ["FastAPI", "Node.js", "Express.js", "Server-Sent Events (SSE)", "WebSockets", "RESTful APIs", "Redis", "Microservices"],
  },
  {
    domain: "Applied AI & Orchestration",
    code: "03 // AI",
    items: ["LangGraph", "Google Gemini API", "Groq / Llama 3", "Tavily Grounding", "ChromaDB / pgvector", "AST Verification", "Prompt Engineering"],
  },
  {
    domain: "Frontend & Visual UX",
    code: "04 // INTERFACE",
    items: ["Next.js (App Router)", "React 19", "Vite", "Tailwind CSS", "D3.js", "Chart.js", "Mermaid.js"],
  },
  {
    domain: "Data, Testing & Cloud",
    code: "05 // INFRA",
    items: ["PostgreSQL", "MongoDB", "SQLite", "Docker", "AWS (App Runner, EB)", "Vercel", "Cloudflare DNS", "Playwright / Vitest / Pytest"],
  },
];

export const HONORS_AND_CERTS: HonorItem[] = [
  {
    title: "Top Finalist — ChatGPT Codex Hackathon 2026",
    issuer: "OpenAI / Community Hackathon",
    detail: "Built Vyapari Sathi, an AI digital bahi khata & UPI reconciliation engine for 63M+ Indian SMEs.",
  },
  {
    title: "Introduction to Machine Learning",
    issuer: "NPTEL · IIT Madras",
    detail: "Credential ID: NPTEL25CS46S349501001",
  },
  {
    title: "Java Programming Training",
    issuer: "IIT Bombay (Spoken Tutorial)",
    detail: "Credential ID: 45517371IJ",
  },
  {
    title: "Generative AI & Cloud Computing Specialization",
    issuer: "IBM SkillsBuild",
    detail: "Applied LLM orchestration, cloud containers, and production inference deployment.",
  },
  {
    title: "Software Engineering Job Simulation",
    issuer: "Electronic Arts (Forage)",
    detail: "Systems architecture, C++ feature design, and code quality engineering simulation.",
  },
  {
    title: "Rapid AI-Product Prototyping Certification",
    issuer: "Vibe2Ship",
    detail: "End-to-end rapid product engineering and live deployment verification.",
  },
];

export const CURATED_PROJECTS: PortfolioProject[] = [
  {
    slug: "heimdall-cache",
    name: "HeimdallCache",
    subdomain: "heimdall.iamsachin.tech",
    hostLabel: "Vercel Edge + Render",
    cnameTarget: "cname.vercel-dns.com",
    status: "live",
    featured: true,
    year: "2026",
    category: "Systems & Infra",
    tags: ["Semantic Cache", "Bifrost Gateway", "Tavily"],
    tagline:
      "Living semantic cache middleware for Bifrost AI Gateway that prevents silent LLM cache rot via real-time Tavily delta-probes.",
    summary:
      "Standard vector semantic caches are temporally blind: when real-world facts (pricing, leadership, APIs) drift, high cosine similarity silently serves stale hallucinations. HeimdallCache decomposes responses into atomic claims, tags entity volatility half-lives, and runs targeted Tavily web probes to compute a 0–100% live Freshness Score and auto-evict decayed entries.",
    impactMetric: "0–100% Live Freshness Score · Edge-Proxied to Render",
    architectureHighlights: [
      "Dual-tier deployment: Vercel edge rewrites proxy /v1/chat/completions and /api/metrics to a persistent Render vector gateway.",
      "Entity volatility classifier assigns adaptive TTL half-lives to time-sensitive claims before caching.",
      "2-tier contradiction detector compares cached atomic assertions against fresh Tavily search deltas with cited web sources.",
      "Multi-view operator console featuring Radar & Telemetry, Living Vector Matrix, ROI Economics Hub, and interactive Swagger UI.",
    ],
    stack: ["Python", "FastAPI", "Bifrost Gateway", "Tavily API", "Vercel Edge", "Render"],
    liveUrl: "https://heimdall-cache.vercel.app/",
    githubUrl: "https://github.com/sachinn-alt/heimdall-cache",
    dnsNote: "Add CNAME `heimdall` -> `cname.vercel-dns.com` in Cloudflare and attach `heimdall.iamsachin.tech` in Vercel Domains.",
  },
  {
    slug: "veritas",
    name: "VERITAS",
    subdomain: "veritas.iamsachin.tech",
    hostLabel: "Next.js 14 + FastAPI + LangGraph",
    cnameTarget: "cname.vercel-dns.com",
    status: "staged",
    featured: true,
    year: "2026",
    category: "AI & Agents",
    tags: ["Multi-Agent", "PRISMA 2020", "Research Cockpit"],
    tagline:
      "Closed-loop multi-agent AI research, IP discovery & zero-trust citation verification cockpit built to eliminate scientific hallucinations.",
    summary:
      "VERITAS pairs automated PRISMA 2020 systematic review pipelines with dual scholarly + patent discovery (arXiv, PubMed, Semantic Scholar, USPTO, Google Patents). An ontological plausibility gate screens impossible queries via Wikidata/NCBI before a zero-trust auditor verifies every URL with live HTTP 200 checks and Crossref metadata validation.",
    impactMetric: "NLI >= 0.90 Critic Loop · Zero-Trust HTTP 200 + Crossref Audit",
    architectureHighlights: [
      "Built the Next.js 14 Research Cockpit featuring live SSE agent telemetry, split-pane PDF bbox provenance highlighting, and a D3.js citation network.",
      "8-agent LangGraph StateGraph orchestration with ontological plausibility gatekeeping and formal PRISMA 2020 exclusion audit trails.",
      "Asynchronous aiohttp link auditor & IP copyright clearance prior to one-click IEEE/ACM LaTeX archive export.",
    ],
    stack: ["Next.js 14", "TypeScript", "FastAPI", "LangGraph", "D3.js", "ChromaDB", "Redis"],
    githubUrl: "https://github.com/Code-Blooded-CS/VERITAS",
    dnsNote: "Deploy `frontend/` on Vercel and assign CNAME `veritas` -> `cname.vercel-dns.com` (backend API hosted separately on `api.veritas.iamsachin.tech`).",
  },
  {
    slug: "omnipitch-ai",
    name: "OmniPitch AI",
    subdomain: "omnipitch.iamsachin.tech",
    hostLabel: "AWS Elastic Beanstalk / App Runner",
    cnameTarget: "omnipitch-app-env.eba-ymczziep.ap-south-1.elasticbeanstalk.com",
    status: "live",
    featured: true,
    year: "2026",
    category: "AI & Agents",
    tags: ["SSE Streaming", "AWS", "FastAPI"],
    tagline:
      "Real-time SSE presentation intelligence engine compiling 5-slide Bento pitch decks, Chart.js ARPU models, and Mermaid diagrams in <5 seconds.",
    summary:
      "Built while leading a 4-member engineering team at BharatCares (IBM SkillsBuild & AICTE). OmniPitch AI replaces slow batch LLM waits with progressive Server-Sent Events streaming, letting founders tweak live Chart.js financial growth parameters, inspect Mermaid architecture graphs, and export investor-ready PDFs with zero API key exposure.",
    impactMetric: "<5s Stream Latency · 9-Vertical Zero-Key Fallback Engine",
    architectureHighlights: [
      "Asynchronous FastAPI SSE pipeline (`/api/stream-deck`) with single-card re-synthesis and exponential backoff retries.",
      "Interactive Chart.js ARPU Multiplier & growth velocity simulator paired with dynamic domain-aware Mermaid.js blueprints.",
      "Containerized via Docker with strict server-side secret isolation for Groq Llama 3.3 (70B) and OpenAI models.",
    ],
    stack: ["FastAPI", "Python", "Server-Sent Events", "Groq Llama 3.3", "Chart.js", "Mermaid.js", "Docker", "AWS"],
    liveUrl: "http://omnipitch-app-env.eba-ymczziep.ap-south-1.elasticbeanstalk.com/",
    githubUrl: "https://github.com/sachinn-alt/omnipitch-ai",
    dnsNote: "Add CNAME `omnipitch` -> `omnipitch-app-env.eba-ymczziep.ap-south-1.elasticbeanstalk.com` (enable Cloudflare Orange Cloud proxy to terminate HTTPS cleanly).",
  },
  {
    slug: "aegis",
    name: "AEGIS (ResiliCoast)",
    subdomain: "aegis.iamsachin.tech",
    hostLabel: "Vercel Production",
    cnameTarget: "cname.vercel-dns.com",
    status: "live",
    featured: true,
    year: "2026",
    category: "Civic & Applied",
    tags: ["Disaster Defense", "Gemini 2.5 Flash", "Geospatial"],
    tagline:
      "Anticipatory cyclone surge & critical infrastructure vulnerability forecaster engineered for India's 7,516 km coastline.",
    summary:
      "Built for NDMA and state EOC workflows (Odisha, West Bengal, Andhra Pradesh, Tamil Nadu, Gujarat), AEGIS shifts coastal disaster management from reactive rescue to physics-grounded T-72h anticipatory defense—combining Haversine storm-surge models, Gemini 2.5 Flash cascading failure diagnosis, and 4-language voice sirens.",
    impactMetric: "T-72h Pre-Landfall Forecasting · 4-Language Voice Dispatch",
    architectureHighlights: [
      "High-contrast Swiss International command-wall UI (WCAG 2.1 AAA 21:1 contrast, 0px radius grid geometry).",
      "Gemini 2.5 Flash & Multimodal Vision triage estimating flood depth from citizen photos for NDRF dispatch.",
      "Instant localized advisories with Web Speech TTS in Odia, Bengali, Hindi, and English across coastal corridors.",
    ],
    stack: ["TypeScript", "React", "Gemini 2.5 Flash", "Google Earth Engine", "Tailwind CSS", "Vercel"],
    liveUrl: "https://aegis-iota-umber.vercel.app/",
    githubUrl: "https://github.com/sachinn-alt/aegis",
    dnsNote: "Add CNAME `aegis` -> `cname.vercel-dns.com` and attach `aegis.iamsachin.tech` in Vercel Project Settings -> Domains.",
  },
  {
    slug: "vyapari-sathi",
    name: "Vyapari Sathi",
    subdomain: "vyapari.iamsachin.tech",
    hostLabel: "Vercel + Render API",
    cnameTarget: "cname.vercel-dns.com",
    status: "live",
    featured: true,
    year: "2026",
    category: "Full-Stack",
    tags: ["FinTech", "UPI Reconciler", "Codex Finalist"],
    tagline:
      "AI-powered Digital Bahi Khata & automated UPI statement reconciler empowering 63M+ Indian SMEs and kirana merchants.",
    summary:
      "Top Finalist project from ChatGPT Codex Hackathon 2026. Vyapari Sathi parses messy bank/UPI CSV remarks ('inv 005', 'part') against sales invoices using Groq Llama 3.3 (70B), generates dynamic UPI payment QR codes, and triggers 1-click localized WhatsApp debt reminders with Indic voice support.",
    impactMetric: "40% Faster Initial Load · Multi-Tier AI UPI Matcher",
    architectureHighlights: [
      "Type-safe React 18 / TypeScript frontend paired with an Express 4 REST service deployed on Render.",
      "Deterministic exact-match + Groq Llama 3.3 semantic remittance matching pipeline across bank and invoice CSVs.",
      "Dynamic UPI QR synthesis, localized WhatsApp credit follow-ups, and Indic Text-to-Speech financial assistant.",
    ],
    stack: ["React 18", "TypeScript", "Node.js", "Express", "Groq Llama 3.3", "Tailwind CSS", "Vercel", "Render"],
    liveUrl: "https://vyapari-sathi-phi.vercel.app/",
    githubUrl: "https://github.com/sachinn-alt/Vyapari-Sathi",
    dnsNote: "Point CNAME `vyapari` -> `cname.vercel-dns.com` (and optionally `api.vyapari` -> `vyapari-sathi-api.onrender.com`).",
  },
  {
    slug: "pg-zerolock-eval",
    name: "PGZeroLock-Eval",
    subdomain: "pgzerolock.iamsachin.tech",
    hostLabel: "Docker + Pytest Benchmark",
    cnameTarget: "cname.vercel-dns.com",
    status: "staged",
    featured: true,
    year: "2026",
    category: "Systems & Infra",
    tags: ["PostgreSQL 16", "AST Grader", "LLM Benchmark"],
    tagline:
      "Benchmark measuring whether frontier LLMs can author zero-downtime PostgreSQL DDL migrations under 10,000+ QPS lock contention.",
    summary:
      "Evaluates Claude 3.5 Sonnet, GPT-4o, and Gemini 1.5 Pro across 10 mission-critical PostgreSQL migration tasks and 120 trials. Uses deterministic pglast/sqlparse AST grading and live 20-thread concurrency simulation to expose transitive FIFO lock stalls (ACCESS EXCLUSIVE exhaustion in 33.3ms) and ORM atomicity bias.",
    impactMetric: "37/37 Pytest Checks · 120 Benchmark Trials Analyzed",
    architectureHighlights: [
      "Deterministic multi-tier AST grader built with `pglast` and `sqlparse` verifying 37 strict lock-safety invariants.",
      "Models Poisson traffic arrival (15,000 QPS) and PgBouncer pool saturation dynamics (`τ = C_pool / λ`).",
      "Validates two-step `NOT VALID` -> `VALIDATE CONSTRAINT`, concurrent index snapshots, and PostgreSQL 14+ partition detachment.",
    ],
    stack: ["PostgreSQL 16+", "Python", "pglast AST", "sqlparse", "Docker", "Pytest"],
    githubUrl: "https://github.com/sachinn-alt/pg-zerodown-eval",
    dnsNote: "Package the static benchmark report viewer on Vercel/GitHub Pages and map `pgzerolock.iamsachin.tech` via CNAME.",
  },
  {
    slug: "clickforge",
    name: "ClickForge",
    subdomain: "clickforge.iamsachin.tech",
    hostLabel: "GitHub Pages + Docker",
    cnameTarget: "sachinn-alt.github.io",
    status: "live",
    featured: false,
    year: "2026",
    category: "Systems & Infra",
    tags: ["Harbor v0.25", "AST Mutation", "Gemini API"],
    tagline:
      "Automated Harbor v0.25.x coding task factory generating verified containerized benchmark tasks from pallets/click.",
    summary:
      "Automates end-to-end synthesis and adversarial validation of coding agent tasks. Enforces an in-place Python AST mutation engine (>=85% threshold), static type/lint gates (ruff, mypy), and blind LLM solvability evaluation inside isolated Linux Docker containers.",
    impactMetric: "100% Mutation Kill (29/29) · 5/5 Container Passes (2,434 Tests)",
    architectureHighlights: [
      "Jaccard dissimilarity planner (`<= 0.45`) ensures orthogonal feature coverage across 5 Click subsystems.",
      "Isolated git worktree verifier tests `nop` failure, `oracle` pass, regression integrity, and AST mutants.",
      "Includes static interactive validation portal built via `clickforge build-site`.",
    ],
    stack: ["Python", "AST Mutation", "Docker", "Google Gemini API", "GitHub Actions", "GitHub Pages"],
    liveUrl: "https://sachinn-alt.github.io/clickforge/",
    githubUrl: "https://github.com/sachinn-alt/clickforge",
    dnsNote: "Add CNAME `clickforge` -> `sachinn-alt.github.io` and set Custom Domain `clickforge.iamsachin.tech` in GitHub Pages.",
  },
  {
    slug: "circlo",
    name: "Circlo (सर्कलो)",
    subdomain: "circlo.iamsachin.tech",
    hostLabel: "Vercel + HuggingFace",
    cnameTarget: "cname.vercel-dns.com",
    status: "live",
    featured: false,
    year: "2026",
    category: "Civic & Applied",
    tags: ["AWS OpenSearch", "Cedar Policy", "E-Waste AI"],
    tagline:
      "Decentralized AI e-waste & informal recycler network connecting kabadiwalas with CPCB-compliant Tier-1 refineries.",
    summary:
      "Addresses toxic informal e-waste dumping and broker exploitation via MobileNet vision classification on HuggingFace, hyperlocal AWS OpenSearch geospatial matching, Cedar policy authorization, and transparent digital scale verification.",
    impactMetric: "7/7 Playwright E2E · CPCB E-Waste Rules 2022 Aligned",
    architectureHighlights: [
      "Hosted custom `circlo-ewaste-mobilenet` classification model on HuggingFace Hub.",
      "Interactive Cedar policy AST evaluator & AWS OpenSearch hyperlocal geospatial pickup engine.",
      "Zero-cloud-cost local parity via LocalStack Docker orchestration and automated CI E2E gates.",
    ],
    stack: ["TypeScript", "React", "AWS OpenSearch", "AWS Cedar", "HuggingFace", "Playwright", "Vercel"],
    liveUrl: "https://circlo-eight.vercel.app/",
    githubUrl: "https://github.com/sachinn-alt/Circlo",
    dnsNote: "Add CNAME `circlo` -> `cname.vercel-dns.com` and link `circlo.iamsachin.tech` in Vercel Domains.",
  },
  {
    slug: "airkin",
    name: "AirKin",
    subdomain: "airkin.iamsachin.tech",
    hostLabel: "Vercel Serverless",
    cnameTarget: "cname.vercel-dns.com",
    status: "live",
    featured: false,
    year: "2026",
    category: "Civic & Applied",
    tags: ["CPCB NAQI", "React 19", "Mass Balance"],
    tagline:
      "All-India winter smog intelligence & indoor PM2.5 mass-balance simulator tracking 34 cities and thermal inversions.",
    summary:
      "Combines live Open-Meteo atmospheric telemetry and India CPCB NAQI indexing with an indoor mass-balance physics model (<1ms recalculation) and bilingual English/Hindi RWA voice alerts powered by Gemini Flash.",
    impactMetric: "32/32 Vitest + Playwright/Axe Passing · 34-City Live Feed",
    architectureHighlights: [
      "Computes Winter Thermal Inversion Trap Score (0–100) and scans 24h windows for safe airing hours.",
      "Multi-model Gemini Flash failover with strict JSON schema validation and server-side key isolation.",
      "Hardened Express/Vercel endpoints (CSP, HSTS, strict CORS, bounded rate limiting).",
    ],
    stack: ["React 19", "TypeScript", "Express", "Google Gemini Flash", "Open-Meteo", "Vitest", "Vercel"],
    liveUrl: "https://airkin.vercel.app/",
    githubUrl: "https://github.com/sachinn-alt/Airkin",
    dnsNote: "Add CNAME `airkin` -> `cname.vercel-dns.com` in Cloudflare DNS.",
  },
  {
    slug: "isitlegit",
    name: "IsItLegit",
    subdomain: "isitlegit.iamsachin.tech",
    hostLabel: "GitHub Pages",
    cnameTarget: "sachinn-alt.github.io",
    status: "live",
    featured: false,
    year: "2026",
    category: "Systems & Infra",
    tags: ["RFC 3986", "Cybersecurity", "Zero Storage"],
    tagline:
      "100% ephemeral, zero-storage RFC 3986 network loophole defender & phishing URL analyzer running purely in browser RAM.",
    summary:
      "Inspects suspicious URLs, SMS alerts, and bank OTP patterns without ever fetching or logging target links. Traps DWORD decimal IP obfuscation, userinfo spoofing, multi-layer percent-encoding, and invisible Unicode homoglyphs.",
    impactMetric: "100% Client-Side Ephemeral · 28/28 Vitest Security Specs",
    architectureHighlights: [
      "Custom `network-loophole-defender.ts` engine catching RFC 3986 address-bar spoofing vectors.",
      "AES-GCM 256-bit Web Crypto API local keyring (100,000 PBKDF2 iterations) for optional user API keys.",
      "Bauhaus Constructivist UI delivering immediate threat classification with zero remote telemetry.",
    ],
    stack: ["TypeScript", "RFC 3986 Parser", "Web Crypto API", "Vitest", "GitHub Pages"],
    liveUrl: "https://sachinn-alt.github.io/isitlegit/",
    githubUrl: "https://github.com/sachinn-alt/isitlegit",
    dnsNote: "Add CNAME `isitlegit` -> `sachinn-alt.github.io` and configure custom domain in repo Settings -> Pages.",
  },
  {
    slug: "eventiq",
    name: "EventiQ",
    subdomain: "eventiq.iamsachin.tech",
    hostLabel: "Vercel Production",
    cnameTarget: "cname.vercel-dns.com",
    status: "live",
    featured: false,
    year: "2026",
    category: "Full-Stack",
    tags: ["React 19", "Algorithmic UX", "Gemini AI"],
    tagline:
      "Intelligent celebration & event management atelier combining budget solvency invariants, 5-stage vendor CRM, and O(n log n) timeline collision checks.",
    summary:
      "Replaces static event planning spreadsheets with deterministic mathematical safeguards—a locked 10–15% contingency shield, minute-by-minute schedule collision detection, sensory color harmonizers, and an offline-resilient Gemini AI Director.",
    impactMetric: "30/30 Vitest + 105/100 Playwright · Zero Oxlint Warnings",
    architectureHighlights: [
      "O(n log n) sweep-line timeline collision detector flagging overlapping cues and zero-buffer transitions.",
      "Strict WCAG 2.1 AA contrast & physical `@media print` day-of coordinator stylesheets.",
      "Dual-mode AI Director combining Gemini Flash with deterministic offline heuristics.",
    ],
    stack: ["React 19", "TypeScript", "Vite 8", "Motion", "Vitest", "Playwright", "Vercel"],
    liveUrl: "https://eventiq-kappa.vercel.app/",
    githubUrl: "https://github.com/sachinn-alt/celebration-event-planner",
    dnsNote: "Add CNAME `eventiq` -> `cname.vercel-dns.com` and attach `eventiq.iamsachin.tech` on Vercel.",
  },
  {
    slug: "snoozescape",
    name: "SnoozeScape",
    subdomain: "snoozescape.iamsachin.tech",
    hostLabel: "Render Cloud",
    cnameTarget: "snoozescape.onrender.com",
    status: "live",
    featured: false,
    year: "2026",
    category: "Civic & Applied",
    tags: ["Web Audio API", "Offline AI", "Canvas Physics"],
    tagline:
      "100% offline-capable procedural ambient soundscape synthesizer and private local AI bedtime companion.",
    summary:
      "Generates multi-layered rain, ocean swell, brown noise, 4.5Hz binaural delta sleep waves, and a resonant 432 Hz Tibetan singing bowl purely with browser mathematics—zero audio downloads, zero tracking, and an interactive stardust sky canvas.",
    impactMetric: "Zero External Audio Files · Pure Web Audio Synthesis",
    architectureHighlights: [
      "Real-time Web Audio API oscillators & noise filters with live spectrum, sine oscilloscope, and nebula visualizers.",
      "Circadian 90-minute REM cycle wake-time calculator + 4-7-8 / Box / Ocean breathing pacer.",
      "Stardust worry-dissolve canvas physics paired with whisper-paced local bedtime narrative synthesis.",
    ],
    stack: ["TypeScript", "Web Audio API", "HTML5 Canvas", "Local AI", "Render"],
    liveUrl: "https://snoozescape.onrender.com",
    githubUrl: "https://github.com/sachinn-alt/snoozescape",
    dnsNote: "Add CNAME `snoozescape` -> `snoozescape.onrender.com` and add custom domain in Render Dashboard.",
  },
  {
    slug: "fifa-2026-nexus",
    name: "FIFA 2026 Nexus",
    subdomain: "fifa.iamsachin.tech",
    hostLabel: "GitHub Pages",
    cnameTarget: "sachinn-alt.github.io",
    status: "live",
    featured: false,
    year: "2026",
    category: "AI & Agents",
    tags: ["Voice UX", "Dual-Persona", "React + Vite"],
    tagline:
      "Voice-first, dual-persona GenAI stadium concierge for World Cup 2026 spectators and venue operations teams.",
    summary:
      "Switches seamlessly between Fan Concierge mode (matchday navigation, transit, accessibility) and Venue Operations command mode using browser-native Web Speech recognition and contextual telemetry.",
    impactMetric: "Voice-First Dual Persona · Zero-Backend Static Edge",
    architectureHighlights: [
      "Web Speech API continuous voice recognition & hands-free spoken guidance.",
      "Persona-adaptive UI architecture separating spectator assistance from stadium operations telemetry.",
    ],
    stack: ["React", "Vite", "TypeScript", "Web Speech API", "GenAI", "GitHub Pages"],
    liveUrl: "https://sachinn-alt.github.io/fifa-2026-assistant/",
    githubUrl: "https://github.com/sachinn-alt/fifa-2026-assistant",
    dnsNote: "Add CNAME `fifa` -> `sachinn-alt.github.io` and link `fifa.iamsachin.tech` in GitHub Pages.",
  },
  {
    slug: "ofrenda-digital",
    name: "Ofrenda Digital",
    subdomain: "ofrenda.iamsachin.tech",
    hostLabel: "Render Cloud",
    cnameTarget: "ofrenda-digital.onrender.com",
    status: "live",
    featured: false,
    year: "2026",
    category: "AI & Agents",
    tags: ["Gemma 2", "Web Audio", "Local-First"],
    tagline:
      "Private, candlelit Día de los Muertos memorial altar & oral history preserver powered locally by open-weight Gemma 2.",
    summary:
      "Translates traditional 3-tier ofrendas into a local-first digital sanctuary with procedural acoustic guitar soundscapes, clickable flickering candles, marigold petal physics, and portable JSON Memory Capsules.",
    impactMetric: "100% Offline-First · Portable Memory Capsules",
    architectureHighlights: [
      "Open-weight Gemma 2 oral history weaver, Calaverita Literaria quartet generator, and remembrance dialogue.",
      "Zero external audio downloads—procedural Web Audio API nylon-string guitar arpeggios and altar chimes.",
    ],
    stack: ["TypeScript", "Gemma 2", "Web Audio API", "Canvas Physics", "Render"],
    liveUrl: "https://ofrenda-digital.onrender.com",
    githubUrl: "https://github.com/sachinn-alt/ofrenda-digital",
    dnsNote: "Add CNAME `ofrenda` -> `ofrenda-digital.onrender.com` and attach custom domain in Render.",
  },
  {
    slug: "shield-auth",
    name: "ShieldAuth",
    subdomain: "auth.iamsachin.tech",
    hostLabel: "Node.js + Express + SQLite",
    cnameTarget: "shield-auth.onrender.com",
    status: "staged",
    featured: false,
    year: "2025",
    category: "Systems & Infra",
    tags: ["JWT Auth", "SQLite", "Security"],
    tagline:
      "Lightweight JWT authentication microservice with persistent SQLite store and live interactive token decoder/inspector.",
    summary:
      "Full REST authentication pipeline (register, login, profile update, account wipe) backed by bcryptjs salted password hashing, HMAC-SHA256 JWT signing, procedural SVG username avatars, and a live header/payload JWT inspector.",
    impactMetric: "Full Auth REST Pipeline · Live JWT Claim Inspector",
    architectureHighlights: [
      "Salted `bcryptjs` credential storage with SQLite relational user persistence (`auth.db`).",
      "Real-time client JWT header & payload inspector with password entropy feedback and end-to-end integration tests.",
    ],
    stack: ["Node.js", "Express", "SQLite", "JWT (HMAC-SHA256)", "bcryptjs"],
    githubUrl: "https://github.com/sachinn-alt/shield_auth",
    dnsNote: "Deploy Node service on Render/Railway and point CNAME `auth` -> assigned origin host.",
  },
  {
    slug: "pantry",
    name: "Pantry",
    subdomain: "pantry.iamsachin.tech",
    hostLabel: "MERN + GitHub Pages",
    cnameTarget: "sachinn-alt.github.io",
    status: "live",
    featured: false,
    year: "2026",
    category: "Full-Stack",
    tags: ["MERN", "Zod", "Zero-Waste"],
    tagline:
      "Full-stack MERN smart kitchen inventory, UTC expiry alert system, and multi-cuisine meal matcher with automatic stock deduction.",
    summary:
      "Built to cut household food waste by tracking Fridge, Freezer, Pantry, and Counter stock across UTC expiry boundaries. Matches 10 global cuisines against non-expired inventory, suggests in-stock spice/herb substitutes, converts metric and culinary units during cooking, and auto-populates budget-capped shopping lists via MongoDB bulkWrite.",
    impactMetric: "16/16 Vitest + Supertest Passing · MongoDB $facet & bulkWrite",
    architectureHighlights: [
      "Mongoose ODM pipeline using $facet analytics, pre-validate normalization hooks, and binary ImageAsset upload storage.",
      "Express REST API validated strictly with Zod schemas, requestTiming latency headers, and centralized error envelopes.",
      "Plural & prep-aware ingredient matcher (Bay Leaves -> bay leaf, Ground Cumin <-> Cumin Seeds) plus offline localStorage fallback.",
    ],
    stack: ["MongoDB", "Express.js", "React 18", "Node.js", "Zod", "Vite", "Vitest"],
    liveUrl: "https://sachinn-alt.github.io/pantry/",
    githubUrl: "https://github.com/sachinn-alt/pantry",
    dnsNote: "Add CNAME `pantry` -> `sachinn-alt.github.io` and link custom domain in GitHub Pages.",
  },
  {
    slug: "provenance",
    name: "Provenance",
    subdomain: "provenance.iamsachin.tech",
    hostLabel: "Vercel Production",
    cnameTarget: "cname.vercel-dns.com",
    status: "live",
    featured: true,
    year: "2026",
    category: "AI & Agents",
    tags: ["Data Intelligence", "Agent DAG", "Verification"],
    tagline:
      "Autonomous multi-agent data intelligence workbench transforming plain-English queries into deduplicated, source-backed datasets.",
    summary:
      "Eliminates brittle web scrapers and raw LLM hallucinations by orchestrating a 6-stage pipeline: Intent Deconstruction, Source Discovery, Page Harvesting, Structured Extraction, Deduplication & Normalization, and Lineage Indexing.",
    impactMetric: "6-Stage Agent DAG · Verifiable Source Lineage",
    architectureHighlights: [
      "Natural-language schema synthesis infers entity constraints, deduplication primary keys, and discovery queries automatically.",
      "Live pipeline DAG telemetry stream tracking source harvesting and validation stages in real time.",
      "Every extracted data record links back to verifiable source citations inside an interactive data workbench.",
    ],
    stack: ["TypeScript", "React", "Multi-Agent DAG", "Structured Extraction", "Vercel"],
    liveUrl: "https://provenance-zeta.vercel.app",
    githubUrl: "https://github.com/sachinn-alt/Provenance",
    dnsNote: "Add CNAME `provenance` -> `cname.vercel-dns.com` and attach domain in Vercel.",
  },
  {
    slug: "terraframe",
    name: "Terraframe AI",
    subdomain: "terraframe.iamsachin.tech",
    hostLabel: "Vercel + Cloudinary + Gemini",
    cnameTarget: "cname.vercel-dns.com",
    status: "live",
    featured: true,
    year: "2026",
    category: "Civic & Applied",
    tags: ["ESG Verification", "Cloudinary", "Gemini Vision"],
    tagline:
      "Impact & sustainability media verification platform turning raw field photos and drone footage into SHA-256 signed ESG timelines.",
    summary:
      "Built for Code Cubicle 6 (Cloudinary Track). Terraframe ingests unindexed restoration field media, computes SHA-256 hashes and binary EXIF coordinates, applies programmable Cloudinary CDN transformations, and pairs Gemini Vision UN SDG object quantification with Haversine before-and-after alignment.",
    impactMetric: "SHA-256 EXIF Proof · Multimodal ESG Audit Pipeline",
    architectureHighlights: [
      "Telemetry ingestion agent extracts cryptographic SHA-256 fingerprints and geolocation EXIF metadata.",
      "Programmable Cloudinary media pipeline handling dynamic transformations, watermarking, and visual deltas.",
      "Gemini Vision & Haversine spatial-temporal alignment pairing field evidence across restoration timelines.",
    ],
    stack: ["TypeScript", "React", "Cloudinary CDN", "Gemini Vision", "SHA-256", "Vercel"],
    liveUrl: "https://terraframe-kappa.vercel.app",
    githubUrl: "https://github.com/sachinn-alt/terraframe",
    dnsNote: "Add CNAME `terraframe` -> `cname.vercel-dns.com` and link domain in Vercel.",
  },
  {
    slug: "razor-recovery-app",
    name: "RazorRecovery",
    subdomain: "razorrecovery.iamsachin.tech",
    hostLabel: "Vercel + SQLite WAL",
    cnameTarget: "cname.vercel-dns.com",
    status: "live",
    featured: false,
    year: "2026",
    category: "Full-Stack",
    tags: ["FinTech", "Razorpay", "Revenue Recovery"],
    tagline:
      "Autonomous payment failure recovery, 15-minute cart-lock micro-checkouts, and bank outage telemetry for Indian D2C commerce.",
    summary:
      "Intercepts failed 3DS OTP drop-offs, issuer downtimes, and UPI limits in real time, routing customers into zero-friction 1-click recovery checkouts across WhatsApp, SMS, and email with automated UTR dispute reconciliation.",
    impactMetric: "HMAC-SHA256 Signed · DPDP Act 2023 Aligned",
    architectureHighlights: [
      "4-stage automated drip recovery cadence (T+0m to T+24h) paired with 15-minute dynamic cart locks.",
      "Node.js + SQLite WAL persistence with HMAC-SHA256 webhook verification and money-debited UTR resolution.",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Node.js", "SQLite WAL", "Razorpay", "Vercel"],
    liveUrl: "https://razorrecovery.vercel.app",
    githubUrl: "https://github.com/sachinn-alt/razor-recovery-app",
    dnsNote: "Add CNAME `razorrecovery` -> `cname.vercel-dns.com` in Vercel Domains.",
  },
  {
    slug: "pm-kisan-sahayak",
    name: "PM-KISAN Sahayak",
    subdomain: "pmkisan.iamsachin.tech",
    hostLabel: "Vercel Production",
    cnameTarget: "cname.vercel-dns.com",
    status: "live",
    featured: false,
    year: "2026",
    category: "Civic & Applied",
    tags: ["GovTech", "Voice-First", "Hindi UX"],
    tagline:
      "Voice-first, WhatsApp-ready citizen DBT companion helping 11+ crore Indian farmers diagnose PFMS rejections and print CSC Seva Parchi slips.",
    summary:
      "Translates cryptic PFMS rejection codes (eKYC expiry, Aadhaar-bank mismatch, land seeding gaps) into plain Hindi voice guidance, nearby Common Service Center (CSC) lookup, and printable zero-fee Seva Parchi action slips.",
    impactMetric: "88% Faster Resolution Model · ₹1,420/Yr Farmer Savings",
    architectureHighlights: [
      "WhatsApp guidance bot simulator with Hindi audio read-aloud and 1-tap printable Seva Parchi receipts.",
      "CSC locator filtering biometric eKYC, Aadhaar bank seeding, and land mutation centers with anti-fraud zero-fee notices.",
    ],
    stack: ["JavaScript", "React", "Web Speech API", "Interactive Maps", "Vercel"],
    liveUrl: "https://pm-kisan-sahayak.vercel.app",
    githubUrl: "https://github.com/sachinn-alt/pm-kisan-sahayak",
    dnsNote: "Add CNAME `pmkisan` -> `cname.vercel-dns.com` in Vercel Domains.",
  },
  {
    slug: "beacon",
    name: "Beacon",
    subdomain: "beacon.iamsachin.tech",
    hostLabel: "Google Cloud Run",
    cnameTarget: "ghs.googlehosted.com",
    status: "live",
    featured: false,
    year: "2026",
    category: "Civic & Applied",
    tags: ["3D Tactile UI", "Civic AI", "Cloud Run"],
    tagline:
      "Hyperlocal 3D-tactile civic infrastructure platform leveraging server-side AI agents to triage, validate, and track neighborhood grievances.",
    summary:
      "Combines an interactive 3D neobrutalist map grid with server-side AI image/text validation to score grievance severity, filter duplicates, and power community upvote verification leaderboards.",
    impactMetric: "AI Severity Triage · 3D Neobrutalist Civic Grid",
    architectureHighlights: [
      "Server-side AI agent inspects citizen reports and photos to classify severity and deduplicate alerts.",
      "Neighborhood verification mechanic awarding civic reputation points for community-confirmed infrastructure issues.",
    ],
    stack: ["TypeScript", "React", "3D Tactile UI", "AI Triage", "Google Cloud Run"],
    liveUrl: "https://ais-pre-cn2bunjhg3x3quta3aq7xy-235786612474.asia-southeast1.run.app",
    githubUrl: "https://github.com/sachinn-alt/beacon",
    dnsNote: "Map custom domain in Google Cloud Run or proxy through Vercel/Cloudflare.",
  },
  {
    slug: "space-event-navigator",
    name: "Space Event Navigator",
    subdomain: "space.iamsachin.tech",
    hostLabel: "Kotlin Native Android",
    cnameTarget: "Pending release distribution",
    status: "staged",
    featured: false,
    year: "2026",
    category: "Full-Stack",
    tags: ["Kotlin", "Android", "Space Telemetry"],
    tagline:
      "Native Kotlin space mission explorer tracking orbital rocket launches, satellite telemetry, and astronomical celestial events.",
    summary:
      "Transforms complex mission telemetry, orbital schedules, and celestial alignment data into an interactive Android experience engineered in native Kotlin.",
    impactMetric: "Native Kotlin App · Real-Time Launch & Mission Feeds",
    architectureHighlights: [
      "Clean native Kotlin UI surfacing orbital rocket launch countdowns and astronomical event calendars.",
      "Structured telemetry aggregation across public space mission feeds.",
    ],
    stack: ["Kotlin", "Android SDK", "Space APIs", "Coroutines"],
    githubUrl: "https://github.com/sachinn-alt/space-event-navigator",
    dnsNote: "Publish web companion or APK landing page and assign `space.iamsachin.tech`.",
  },
  {
    slug: "ecosphere",
    name: "EcoSphere",
    subdomain: "ecosphere.iamsachin.tech",
    hostLabel: "GitHub Repository",
    cnameTarget: "sachinn-alt.github.io",
    status: "staged",
    featured: false,
    year: "2026",
    category: "Civic & Applied",
    tags: ["Climate Math", "SPA", "DEFRA / EPA"],
    tagline:
      "Interactive carbon footprint calculator and planetary warming simulator aligned with US EPA and UK DEFRA emission factors.",
    summary:
      "Models annual CO2e across transportation, home energy clean-mix offsets, diet profiles, and lifestyle consumption with interactive forecast sliders and gamified reduction commitments.",
    impactMetric: "EPA & UK DEFRA Aligned · Multi-Factor Emissions Engine",
    architectureHighlights: [
      "Deterministic kg CO2e/year physics model spanning 4 consumption domains and clean-energy offsets.",
      "Donut/Bar visual analytics paired with global adoption temperature & sea-level impact simulation.",
    ],
    stack: ["JavaScript", "React", "Interactive Charts", "Emissions Math"],
    githubUrl: "https://github.com/sachinn-alt/ecosphere",
    dnsNote: "Deploy static SPA to Vercel or GitHub Pages and point `ecosphere.iamsachin.tech`.",
  },
];

const syncedProjects = githubSyncedRaw as PortfolioProject[];
const seenKeys = new Set(
  CURATED_PROJECTS.map((p) => p.slug.toLowerCase())
);

export const PROJECTS: PortfolioProject[] = [
  ...CURATED_PROJECTS,
  ...syncedProjects.filter((p) => !seenKeys.has(p.slug.toLowerCase())),
];

export const RESUME_SUMMARY =
  "Aspiring Software Development Engineer and Computer Science undergraduate with hands-on experience architecting full-stack web applications and real-time backend systems across Python, TypeScript, React.js, and Java. Spearheaded a 4-member developer team to build OmniPitch AI, architecting an asynchronous FastAPI streaming engine with Server-Sent Events (SSE) that reduced compilation latency to <5 seconds on AWS.";

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "codex-hackathon-2026",
    title: "Top Finalist — ChatGPT Codex Hackathon 2026",
    issuer: "OpenAI / Community Hackathon",
    category: "Internships & Hackathons",
    issued: "2026",
    summary:
      "Selected among top finalists for building Vyapari Sathi, an AI-powered Digital Bahi Khata & UPI statement reconciler serving Indian SMEs and kirana merchants.",
    skills: ["React", "TypeScript", "Node.js", "Groq Llama 3.3", "FinTech UX"],
  },
  {
    id: "bharatcares-genai-cloud",
    title: "Generative AI & Cloud Computing Lead Intern",
    issuer: "BharatCares® × IBM SkillsBuild × AICTE",
    category: "Internships & Hackathons",
    issued: "Jun 2026 – Jul 2026",
    summary:
      "Led a 4-member agile team to engineer and ship OmniPitch AI from concept to containerized AWS production using FastAPI and Server-Sent Events.",
    skills: ["Team Leadership", "FastAPI", "SSE", "Docker", "AWS App Runner"],
  },
  {
    id: "ibm-skillsbuild-genai",
    title: "Generative AI & Cloud Computing Specialization",
    issuer: "IBM SkillsBuild",
    category: "Cloud & AI",
    issued: "2026",
    summary:
      "Completed specialization covering generative AI application pipelines, prompt engineering, containerization, and cloud microservice deployment.",
    skills: ["Generative AI", "LLM Pipelines", "Cloud Architecture", "Containers"],
  },
  {
    id: "nptel-ml-iit-madras",
    title: "Introduction to Machine Learning",
    issuer: "NPTEL · IIT Madras",
    category: "Core CS & ML",
    issued: "2025",
    credentialId: "NPTEL25CS46S349501001",
    summary:
      "Proctored national certification covering supervised & unsupervised learning, generalization, regularization, neural networks, and model evaluation.",
    skills: ["Machine Learning", "Statistical Modeling", "Evaluation", "Python"],
  },
  {
    id: "iit-bombay-java",
    title: "Java Programming Training",
    issuer: "IIT Bombay · Spoken Tutorial",
    category: "Core CS & ML",
    issued: "2024",
    credentialId: "45517371IJ",
    summary:
      "Verified hands-on certification in object-oriented programming, collections, exception handling, and core Java engineering patterns.",
    skills: ["Java", "OOP", "Collections", "Data Structures"],
  },
  {
    id: "eduskills-android",
    title: "Android Developer Virtual Internship",
    issuer: "EduSkills Foundation®",
    category: "Internships & Hackathons",
    issued: "Oct 2025 – Nov 2025",
    summary:
      "Built native Kotlin Android modules following MVVM patterns, Retrofit networking, and Coroutines async pipelines with 35% less UI thread blocking.",
    skills: ["Kotlin", "Android SDK", "MVVM", "Retrofit", "Coroutines"],
  },
  {
    id: "vibe2ship-prototyping",
    title: "Rapid AI-Product Prototyping Certification",
    issuer: "Vibe2Ship",
    category: "Cloud & AI",
    issued: "2026",
    summary:
      "Validated rapid end-to-end AI product scoping, live telemetry instrumentation, and production cloud shipping workflows.",
    skills: ["Rapid Prototyping", "AI Workflows", "Full-Stack Shipping"],
  },
  {
    id: "ea-forage-swe",
    title: "Software Engineering Job Simulation",
    issuer: "Electronic Arts (Forage)",
    category: "Core CS & ML",
    issued: "2025",
    summary:
      "Completed practical engineering tasks spanning feature design proposals, C++ architecture modeling, and code quality optimization.",
    skills: ["C++", "System Design", "Feature Specs", "Optimization"],
  },
];

export const HOBBIES: HobbyItem[] = [
  {
    id: "hackathons",
    title: "Hackathons & Weekend Prototyping",
    code: "01 // BUILD",
    tagline: "Turning wild whiteboard ideas into deployed URLs in 24–48 hours.",
    description:
      "Most of my favorite subdomains started as caffeine-fueled hackathon sprints—testing new AI models, shipping fast backends, and racing the submission clock.",
    highlights: ["Rapid MVP Scoping", "Live Demo Storytelling", "Full-Stack Sprints"],
  },
  {
    id: "photography-travel",
    title: "Photography & Travel",
    code: "02 // LENS",
    tagline: "Chasing golden hour across Kolkata streets, coastal Digha, and festive nights.",
    description:
      "Stepping away from screens with a camera—capturing everyday street geometry, coastal horizons in Digha, Jagadharti Puja lights, and quiet village mornings.",
    highlights: ["Kolkata Streets", "Digha Coastline", "Festive & Night Shots"],
  },
  {
    id: "design-typography",
    title: "UI/UX Design, Typography & Digital Art",
    code: "03 // CRAFT",
    tagline: "Obsessing over Swiss grids, hairline borders, and tactile dark interfaces.",
    description:
      "I enjoy designing visual systems from scratch—pairing monospace telemetry with crisp editorial typography, custom SVG marks, and zero-clutter layouts.",
    highlights: ["Editorial Grids", "Design Systems", "SVG & Visual Craft"],
  },
  {
    id: "music-gaming-fitness",
    title: "Music, Gaming & Fitness",
    code: "04 // RECHARGE",
    tagline: "Lo-fi soundscapes, tactical games, and staying active off the clock.",
    description:
      "Balancing deep coding sessions with ambient playlists, competitive gaming sessions with friends, and regular workouts to reset focus.",
    highlights: ["Ambient & Soundscapes", "Gaming", "Fitness & Sports"],
  },
];

// Add your real photos/videos into `public/hobbies/` and register them here.
export const HOBBY_MEDIA: HobbyMediaItem[] = [];
