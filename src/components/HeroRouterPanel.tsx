"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, GitBranch, Layers, Server } from "lucide-react";
import { PROJECTS, SITE_PROFILE } from "@/data/portfolio";

const HERO_NODES = PROJECTS.slice(0, 6);

export function HeroRouterPanel() {
  const [activeSlug, setActiveSlug] = useState<string>(HERO_NODES[0].slug);
  const selected = HERO_NODES.find((p) => p.slug === activeSlug) ?? HERO_NODES[0];

  return (
    <div className="min-w-0 overflow-hidden border border-white/12 bg-[#0c1017]/95">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5 font-mono text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <Server className="h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span>SUBDOMAIN_ROUTER</span>
        </div>
        <span className="truncate text-[11px] text-emerald-400">
          {SITE_PROFILE.domain} → *.{SITE_PROFILE.domain}
        </span>
      </div>

      <div className="grid grid-cols-1 border-b border-white/10 sm:grid-cols-2">
        {HERO_NODES.map((node) => {
          const isSelected = node.slug === selected.slug;
          const prefix = node.subdomain.replace(`.${SITE_PROFILE.domain}`, "");
          return (
            <button
              key={node.slug}
              type="button"
              onClick={() => setActiveSlug(node.slug)}
              className={`flex min-w-0 items-center justify-between border-b border-white/5 px-4 py-3 text-left font-mono text-xs transition-colors sm:py-2.5 sm:odd:border-r sm:odd:border-white/5 ${
                isSelected
                  ? "bg-amber-400/10 text-amber-300"
                  : "text-slate-300 hover:bg-white/[0.03]"
              }`}
            >
              <span className="truncate">
                <span className="text-slate-500">https://</span>
                <span className={isSelected ? "font-semibold text-amber-300" : "text-slate-100"}>
                  {prefix}
                </span>
                <span className="text-slate-500">.{SITE_PROFILE.domain}</span>
              </span>
              <span
                className={`ml-2 h-2 w-2 shrink-0 rounded-full ${
                  node.status === "live" ? "bg-emerald-400" : "bg-sky-400"
                }`}
                title={node.status === "live" ? "Live upstream deployed" : "Staged repository"}
              />
            </button>
          );
        })}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-lg font-semibold text-white">
                {selected.name}
              </h3>
              <span
                className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                  selected.status === "live"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-sky-500/30 bg-sky-500/10 text-sky-300"
                }`}
              >
                {selected.status === "live" ? "Live Upstream" : "Staged"}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              {selected.tagline}
            </p>
          </div>
        </div>

        <div className="space-y-2 border border-white/10 bg-[#07090d] p-3 font-mono text-[11px]">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <span className="shrink-0 text-slate-400">DOMAIN</span>
            <span className="truncate text-slate-200">{selected.category}</span>
          </div>
          <div className="flex flex-col gap-0.5 border-t border-white/5 pt-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:border-0 sm:pt-0">
            <span className="shrink-0 text-slate-400">BENCHMARK</span>
            <span className="break-words text-amber-300 sm:truncate">{selected.impactMetric}</span>
          </div>
          <div className="flex flex-col gap-0.5 border-t border-white/5 pt-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:border-0 sm:pt-0">
            <span className="shrink-0 text-slate-400">RUNTIME</span>
            <span className="truncate text-slate-200">{selected.hostLabel}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/projects/${selected.slug}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs text-white transition-colors hover:border-amber-400/50 hover:text-amber-300 sm:py-1.5"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Inspect Architecture</span>
          </Link>

          {selected.liveUrl && (
            <a
              href={selected.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-amber-400/50 bg-amber-400/15 px-3 py-2 font-mono text-xs font-medium text-amber-200 transition-colors hover:bg-amber-400/25 sm:py-1.5"
            >
              <span>Launch App</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {selected.githubUrl && (
            <a
              href={selected.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/10 px-3 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white sm:py-1.5"
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>Source</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
