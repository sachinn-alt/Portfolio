# iamsachin.tech — Portfolio & Subdomain Hub

Personal engineering portfolio and multi-subdomain directory for **Sachin Kumar Singh** ([iamsachin.tech](https://iamsachin.tech)).

- **Repository:** [github.com/sachinn-alt/Portfolio](https://github.com/sachinn-alt/Portfolio)
- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Design System:** Architectural Dark Editorial (`#07090D` obsidian canvas, hairline structural grids, amber/emerald telemetry)

## Key Features

- **Interactive Subdomain Router (`HeroRouterPanel`):** Preview how `iamsachin.tech` fans out across `heimdall.`, `veritas.`, `omnipitch.`, `aegis.`, `vyapari.`, and `pgzerolock.` subdomains.
- **Command Palette Quick Launcher (`⌘K` / `/`):** Keyboard-navigable search across every project, stack, and subdomain.
- **Filterable Subdomain Directory:** Filter across categories (`AI & Agents`, `Systems & Infra`, `Full-Stack`, `Civic & Applied`), live deployment status, or stack keywords.
- **Dedicated Architecture Case Studies (`/projects/[slug]`):** Statically generated technical deep-dives with problem context, architectural highlights, and copyable Cloudflare `CNAME` records.
- **DNS Control Plane (`#topology`):** Copy-ready CNAME routing table matching Cloudflare DNS (`Full (strict)` SSL) with Vercel, Render, AWS, and GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Subdomain DNS Setup

See [SUBDOMAIN_DNS_GUIDE.md](./SUBDOMAIN_DNS_GUIDE.md) for step-by-step Cloudflare + Vercel custom domain and `*.iamsachin.tech` subdomain wiring instructions.
