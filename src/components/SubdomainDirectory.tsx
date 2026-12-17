"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  Globe,
  RefreshCw,
  Search,
  Sparkles,
} from "lucide-react";
import {
  PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from "@/data/portfolio";
import type { SyncedGitHubProject } from "@/lib/github-sync";

type DisplayProject = PortfolioProject | SyncedGitHubProject;

interface GitHubSyncResponse {
  synced: boolean;
  discoveredCount?: number;
  newProjects?: SyncedGitHubProject[];
}

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & Agents",
  "Systems & Infra",
  "Full-Stack",
  "Civic & Applied",
];

function isRuntimeSynced(project: DisplayProject): project is SyncedGitHubProject {
  return "syncedFromGitHub" in project && project.syncedFromGitHub === true;
}

function StatusBadge({ status }: { status: PortfolioProject["status"] }) {
  const isLive = status === "live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
        isLive
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
          : "border-sky-500/30 bg-sky-500/10 text-sky-300"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isLive ? "bg-emerald-400" : "bg-sky-400"
        }`}
      />
      {isLive ? "Live Upstream" : "Staged Repo"}
    </span>
  );
}

function ProjectCard({
  project,
  compact = false,
}: {
  project: DisplayProject;
  compact?: boolean;
}) {
  const runtimeSynced = isRuntimeSynced(project);
  const externalFallback = project.liveUrl ?? project.githubUrl ?? "#projects";

  return (
    <article className="hairline-panel group flex min-w-0 flex-col justify-between p-4 transition-colors sm:p-6">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex max-w-full min-w-0 items-center gap-1.5 border border-white/10 bg-[#07090d] px-2.5 py-1 font-mono text-[11px] text-amber-300">
            <Globe className="h-3 w-3 shrink-0 text-amber-400" />
            <span className="truncate">{project.subdomain}</span>
          </div>
          <div className="flex items-center gap-1.5">
            {runtimeSynced && (
              <span className="border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-200">
                GitHub Sync
              </span>
            )}
            <StatusBadge status={project.status} />
          </div>
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-amber-300">
            {runtimeSynced ? (
              <a href={externalFallback} target="_blank" rel="noopener noreferrer">
                {project.name}
              </a>
            ) : (
              <Link href={`/projects/${project.slug}`}>{project.name}</Link>
            )}
          </h3>
          <span className="font-mono text-[11px] text-slate-500">
            {project.year}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {project.tagline}
        </p>

        {!compact && (
          <div className="mt-4 border-l-2 border-amber-400/60 bg-[#07090d]/80 px-3 py-2 font-mono text-[11px] text-amber-200">
            {project.impactMetric}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, compact ? 4 : 6).map((tech) => (
            <span
              key={tech}
              className="border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-4">
        {runtimeSynced ? (
          <a
            href={project.githubUrl ?? externalFallback}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:text-amber-300"
          >
            <span>Inspect Repo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : (
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:text-amber-300"
          >
            <span>Architecture</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 border border-white/10 px-3 py-1.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <GitBranch className="h-3 w-3" />
              <span>Code</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 font-mono text-[11px] font-medium text-amber-200 transition-colors hover:bg-amber-400/20"
            >
              <span>Live</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function SubdomainDirectory() {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [liveOnly, setLiveOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [runtimeSynced, setRuntimeSynced] = useState<SyncedGitHubProject[]>([]);
  const [syncState, setSyncState] = useState<"idle" | "syncing" | "synced" | "offline">("idle");

  const syncFromGitHub = useCallback(async () => {
    setSyncState("syncing");
    try {
      const res = await fetch("/api/github-repos");
      if (!res.ok) {
        setSyncState("offline");
        return;
      }
      const data = (await res.json()) as GitHubSyncResponse;
      if (data.synced && Array.isArray(data.newProjects)) {
        setRuntimeSynced(data.newProjects);
        setSyncState("synced");
      } else {
        setSyncState("offline");
      }
    } catch {
      setSyncState("offline");
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void syncFromGitHub();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [syncFromGitHub]);

  const allProjects = useMemo<DisplayProject[]>(() => {
    const staticSlugs = new Set(PROJECTS.map((p) => p.slug));
    const extras = runtimeSynced.filter((p) => !staticSlugs.has(p.slug));
    return [...PROJECTS, ...extras];
  }, [runtimeSynced]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((project) => {
      if (category !== "All" && project.category !== category) return false;
      if (liveOnly && project.status !== "live") return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.subdomain.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q)) ||
        project.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allProjects, category, liveOnly, query]);

  const flagship = filtered.filter((p) => p.featured);
  const directory = filtered.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-t border-white/10 py-12 sm:py-20 lg:py-24"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              01 // Subdomain Project Pavilion
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Engineered Systems &amp; Live Subdomains
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Each flagship product and benchmark owns a dedicated{" "}
              <code className="border border-white/10 bg-[#0c1017] px-1.5 py-0.5 font-mono text-xs text-amber-300">
                *.iamsachin.tech
              </code>{" "}
              subdomain — automatically syncing new public GitHub repositories
              from{" "}
              <a
                href="https://github.com/sachinn-alt"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-amber-300 underline decoration-amber-400/40 underline-offset-4 hover:text-amber-200"
              >
                @sachinn-alt
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
            <button
              type="button"
              onClick={() => void syncFromGitHub()}
              disabled={syncState === "syncing"}
              className="inline-flex items-center gap-1.5 border border-white/12 bg-[#0c1017] px-3 py-1.5 text-xs text-slate-200 transition-colors hover:border-amber-400/50 hover:text-amber-300 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-amber-400 ${
                  syncState === "syncing" ? "animate-spin" : ""
                }`}
              />
              <span>
                {syncState === "syncing"
                  ? "Syncing GitHub..."
                  : syncState === "synced" && runtimeSynced.length > 0
                  ? `Synced +${runtimeSynced.length} GitHub`
                  : "Sync from GitHub"}
              </span>
            </button>
            <span>
              Showing{" "}
              <span className="font-semibold text-white">{filtered.length}</span>{" "}
              of {allProjects.length} projects
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border border-white/10 bg-[#0c1017]/90 p-3.5 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Project categories"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[38px] shrink-0 border px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? "border-amber-400/60 bg-amber-400/15 text-amber-200"
                      : "border-white/10 bg-[#07090d] text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter stack or subdomain..."
                aria-label="Filter projects by name, stack, or subdomain"
                className="min-h-[40px] w-full border border-white/12 bg-[#07090d] py-2 pl-9 pr-3 font-mono text-base text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none sm:min-h-[36px] sm:py-1.5 sm:text-xs"
              />
            </div>

            <button
              type="button"
              onClick={() => setLiveOnly((prev) => !prev)}
              aria-pressed={liveOnly}
              className={`inline-flex min-h-[40px] items-center justify-center gap-2 border px-3 py-2 font-mono text-xs transition-colors sm:min-h-[36px] sm:py-1.5 ${
                liveOnly
                  ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                  : "border-white/12 bg-[#07090d] text-slate-300 hover:border-white/25"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  liveOnly ? "bg-emerald-400" : "bg-slate-500"
                }`}
              />
              <span>Live Only</span>
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 border border-white/10 bg-[#0c1017] p-10 text-center">
            <p className="font-mono text-sm text-slate-300">
              No projects match those filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setLiveOnly(false);
                setQuery("");
              }}
              className="mt-4 border border-amber-400/40 bg-amber-400/10 px-4 py-2 font-mono text-xs text-amber-200 hover:bg-amber-400/20"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            {flagship.length > 0 && (
              <div className="mt-8">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  <span>Flagship Architecture Spotlight</span>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  {flagship.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              </div>
            )}

            {directory.length > 0 && (
              <div className="mt-12">
                <div className="mb-4 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-slate-400">
                  <span>Complete Subdomain Directory ({directory.length})</span>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {directory.map((project) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      compact
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
