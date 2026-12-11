<div align="center">

# 🌐 iamsachin.tech

### **Personal Engineering Portfolio & Multi-Subdomain Project Hub**

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel + Cloudflare](https://img.shields.io/badge/Deploy-Vercel_%2B_Cloudflare_DNS-F59E0B?style=for-the-badge&logo=vercel&logoColor=white)](./SUBDOMAIN_DNS_GUIDE.md)

*The central root hub for **Sachin Kumar Singh** (`iamsachin.tech`), unifying 15 distributed systems, applied AI, full-stack, and civic applications under dedicated `*.iamsachin.tech` subdomains.*

[Overview](#-architecture--subdomain-topology) · [Key Features](#-key-features) · [Subdomain Registry](#-subdomain-project-registry) · [Design System](#-architectural-dark-editorial-design) · [Structure](#-repository-structure) · [Setup & Deploy](#-local-development--verification)

</div>

---

## 🧭 Architecture & Subdomain Topology

Instead of burying projects behind static screenshots, **`iamsachin.tech`** acts as a live engineering index and DNS control plane where each shipped application runs on its optimal cloud runtime and connects cleanly via Cloudflare `CNAME` records:

```mermaid
flowchart TB
    Root["🌐 iamsachin.tech<br/>(Next.js 16 Root Portfolio · Vercel)"]
    CF["☁️ Cloudflare DNS<br/>(Full Strict TLS · Subdomain CNAMEs)"]

    Root --> CF
    CF --> V["▲ Vercel Edge<br/>heimdall · aegis · vyapari · circlo · airkin · eventiq"]
    CF --> A["🟠 AWS Cloud<br/>omnipitch.iamsachin.tech"]
    CF --> R["🟢 Render Cloud<br/>snoozescape · ofrenda · auth"]
    CF --> G["📘 GitHub Pages<br/>clickforge · isitlegit · fifa"]
    CF --> S["🧪 Staged / Research Cockpits<br/>veritas · pgzerolock"]
```

---

## ⚡ Key Features

- **🎛️ Interactive Subdomain Router (`HeroRouterPanel`)** — Inspect flagship subdomains (`heimdall`, `veritas`, `omnipitch`, `aegis`, `vyapari`, `pgzerolock`) right in the hero with live CNAME targets, host tiers, benchmark metrics, and one-click app launch.
- **⌨️ Command Palette Quick Launcher (`⌘K` / `/`)** — Keyboard-navigable search across all 15 projects, tech stacks, and `*.iamsachin.tech` subdomains (`↑↓` navigate, `↵` open case study, `ESC` close, plus 1-click email copy).
- **🔍 Filterable Subdomain Pavilion (`#projects`)** — Filter projects across **4 domains** (`AI & Agents`, `Systems & Infra`, `Full-Stack`, `Civic & Applied`), toggle **Live Upstream Only**, or filter live by stack/subdomain keywords.
- **📐 Dedicated Architecture Case Studies (`/projects/[slug]`)** — Statically generated technical deep-dives for every project (`21/21` prerendered routes) detailing the problem space, engineering highlights, tech stack, copyable Cloudflare `CNAME` spec, and prev/next navigation.
- **🛰️ Cloudflare DNS Control Plane (`#topology`)** — Built-in routing matrix showing every subdomain's `CNAME` target, runtime host, and 1-click copy button alongside `Full (strict)` TLS guidance.
- **💼 Engineering Experience & Verified Credentials (`#experience`, `#stack`)** — Highlights internships at **BharatCares® (IBM SkillsBuild & AICTE)** and **EduSkills Foundation®**, B.Tech CSE coursework, **ChatGPT Codex Hackathon 2026 Top Finalist**, NPTEL IIT Madras, IIT Bombay, and EA Forage credentials.
- **📦 Self-Hosted Typography (`@fontsource-variable`)** — Bundles `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono` locally so `next build` passes with zero external font network dependencies.

---

## 🌐 Subdomain Project Registry

| Subdomain | Project | Category | Upstream Host | Key Benchmark |
| :--- | :--- | :--- | :--- | :--- |
| `heimdall.iamsachin.tech` | [**HeimdallCache**](https://github.com/sachinn-alt/heimdall-cache) | Systems & Infra | [Vercel](https://heimdall-cache.vercel.app/) + Render | `0–100%` Live Freshness Score via Tavily |
| `veritas.iamsachin.tech` | [**VERITAS**](https://github.com/Code-Blooded-CS/VERITAS) | AI & Agents | Next.js 14 + FastAPI (Staged) | `NLI >= 0.90` Critic Loop · PRISMA 2020 |
| `omnipitch.iamsachin.tech` | [**OmniPitch AI**](https://github.com/sachinn-alt/omnipitch-ai) | AI & Agents | [AWS Elastic Beanstalk](http://omnipitch-app-env.eba-ymczziep.ap-south-1.elasticbeanstalk.com/) | `<5s` FastAPI SSE Deck Compilation |
| `aegis.iamsachin.tech` | [**AEGIS (ResiliCoast)**](https://github.com/sachinn-alt/aegis) | Civic & Applied | [Vercel](https://aegis-iota-umber.vercel.app/) | `T-72h` Cyclone Surge & 4-Lang Voice Alerts |
| `vyapari.iamsachin.tech` | [**Vyapari Sathi**](https://github.com/sachinn-alt/Vyapari-Sathi) | Full-Stack | [Vercel](https://vyapari-sathi-phi.vercel.app/) + Render | `40%` Faster Load · Groq UPI Reconciler |
| `pgzerolock.iamsachin.tech` | [**PGZeroLock-Eval**](https://github.com/sachinn-alt/pg-zerodown-eval) | Systems & Infra | Docker + Pytest (Staged) | `37/37` Pytest Checks · 120 LLM Trials |
| `clickforge.iamsachin.tech` | [**ClickForge**](https://github.com/sachinn-alt/clickforge) | Systems & Infra | [GitHub Pages](https://sachinn-alt.github.io/clickforge/) | `100%` Mutation Kill (`29/29`) · 2,434 Tests |
| `circlo.iamsachin.tech` | [**Circlo (सर्कलो)**](https://github.com/sachinn-alt/Circlo) | Civic & Applied | [Vercel](https://circlo-eight.vercel.app/) + HuggingFace | `7/7` Playwright E2E · CPCB Compliant |
| `airkin.iamsachin.tech` | [**AirKin**](https://github.com/sachinn-alt/Airkin) | Civic & Applied | [Vercel](https://airkin.vercel.app/) | `32/32` Vitest · 34-City Live CPCB NAQI |
| `isitlegit.iamsachin.tech` | [**IsItLegit**](https://github.com/sachinn-alt/isitlegit) | Systems & Infra | [GitHub Pages](https://sachinn-alt.github.io/isitlegit/) | `100%` Client RAM · `28/28` Security Specs |
| `eventiq.iamsachin.tech` | [**EventiQ**](https://github.com/sachinn-alt/celebration-event-planner) | Full-Stack | [Vercel](https://eventiq-kappa.vercel.app/) | `30/30` Vitest + `105/100` Playwright |
| `snoozescape.iamsachin.tech` | [**SnoozeScape**](https://github.com/sachinn-alt/snoozescape) | Civic & Applied | [Render](https://snoozescape.onrender.com) | Zero External Audio · Web Audio Synthesis |
| `fifa.iamsachin.tech` | [**FIFA 2026 Nexus**](https://github.com/sachinn-alt/fifa-2026-assistant) | AI & Agents | [GitHub Pages](https://sachinn-alt.github.io/fifa-2026-assistant/) | Voice-First Dual-Persona Stadium Concierge |
| `ofrenda.iamsachin.tech` | [**Ofrenda Digital**](https://github.com/sachinn-alt/ofrenda-digital) | AI & Agents | [Render](https://ofrenda-digital.onrender.com) | `100%` Offline-First Gemma 2 Sanctuary |
| `auth.iamsachin.tech` | [**ShieldAuth**](https://github.com/sachinn-alt/shield_auth) | Systems & Infra | Node + SQLite (Staged) | REST JWT Auth + Live Token Inspector |

---

## 🎨 Architectural Dark Editorial Design

| Token | Value | Role |
| :--- | :--- | :--- |
| **Obsidian Canvas** | `#07090D` | Primary architectural background with `64px` structural hairline grid |
| **Elevated Panel** | `#0C1017` | Card surfaces with `rgba(255, 255, 255, 0.08)` hairline borders |
| **Primary Ink** | `#F4F5F7` | High-contrast headings and body copy |
| **Amber Telemetry** | `#F59E0B` | Subdomain pills, keyboard triggers, and verified impact callouts |
| **Emerald / Sky** | `#10B981` / `#38BDF8` | Live upstream status indicators vs. staged repository badges |
| **Typography** | `Space Grotesk` · `Plus Jakarta Sans` · `JetBrains Mono` | Display headings, readable prose, and monospace DNS/metrics |

---

## 📁 Repository Structure

```text
Portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css              # Tailwind v4 tokens & architectural hairline grid
│   │   ├── icon.svg                 # SK architectural monogram favicon
│   │   ├── layout.tsx               # Self-hosted variable fonts & SEO metadata
│   │   ├── not-found.tsx            # 404 route handler
│   │   ├── page.tsx                 # Main portfolio landing page
│   │   └── projects/[slug]/page.tsx # Statically generated case-study routes
│   ├── components/
│   │   ├── CommandPalette.tsx       # ⌘K / "/" keyboard-driven subdomain launcher
│   │   ├── ContactFooter.tsx        # Direct contact, copy-email action & colophon
│   │   ├── CopyTextButton.tsx       # Reusable clipboard feedback button
│   │   ├── DnsTopologySection.tsx   # Cloudflare CNAME table with 1-click copy
│   │   ├── ExperienceSection.tsx    # Internships, education, credentials & stack matrix
│   │   ├── HeroRouterPanel.tsx      # Interactive hero subdomain topology switcher
│   │   ├── Navbar.tsx               # Sticky header with responsive mobile menu
│   │   ├── PortfolioShell.tsx       # Global keyboard shortcut & shell state wrapper
│   │   └── SubdomainDirectory.tsx   # Category, live-status & keyword project filtering
│   └── data/
│       └── portfolio.ts             # Single source of truth for profile & 15 subdomains
├── SUBDOMAIN_DNS_GUIDE.md           # Step-by-step Cloudflare + Vercel DNS playbook
├── vercel.json                      # Vercel framework config & security headers
├── next.config.ts                   # Next.js 16 Cache Components & Turbopack CSS setup
├── tsconfig.json                    # Strict TypeScript config
└── package.json                     # Dependencies & npm scripts
```

---

## 🛠️ Local Development & Verification

### Prerequisites
- **Node.js 20+** (verified on `v22.20.0`) and **npm**

### 1. Run Locally
```bash
git clone https://github.com/sachinn-alt/Portfolio.git
cd Portfolio
npm install
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 2. Typecheck, Lint & Production Build
```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```
The production build statically prerenders all **21 routes** (`/`, `/_not-found`, `/icon.svg`, and all 15 `/projects/[slug]` pages).

---

## ☁️ Deploying `iamsachin.tech` & Wiring Subdomains

1. Push your changes to `https://github.com/sachinn-alt/Portfolio`.
2. Import the repository into **Vercel** and attach `iamsachin.tech` + `www.iamsachin.tech` under **Settings → Domains**.
3. Follow **[SUBDOMAIN_DNS_GUIDE.md](./SUBDOMAIN_DNS_GUIDE.md)** to configure **Cloudflare DNS (`Full (strict)` SSL)** and map each `*.iamsachin.tech` CNAME record to its target deployment.

---

<div align="center">

Built by [**Sachin Kumar Singh**](https://github.com/sachinn-alt) · **Kolkata, India** · [`sachinsingh13112004@gmail.com`](mailto:sachinsingh13112004@gmail.com)

</div>
