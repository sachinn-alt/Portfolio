"use client";

import { useState } from "react";
import { Check, Copy, Network, ShieldCheck } from "lucide-react";
import { PROJECTS, SITE_PROFILE } from "@/data/portfolio";

export function DnsTopologySection({
  sectionNumber = "06",
}: {
  sectionNumber?: string;
}) {
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [showAllRows, setShowAllRows] = useState(false);

  const visibleProjects = showAllRows ? PROJECTS : PROJECTS.slice(0, 8);

  async function copyValue(slug: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 1600);
    } catch {
      // Clipboard blocked in non-HTTPS/restricted context
    }
  }

  return (
    <section
      id="topology"
      className="border-t border-white/10 py-16 sm:py-24"
      aria-labelledby="topology-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              {`${sectionNumber} // DNS & Subdomain Topology`}
            </p>
            <h2
              id="topology-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Cloudflare + Vercel Subdomain Control Plane
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Every project is decoupled into its own deployment runtime and unified
              under{" "}
              <code className="border border-white/10 bg-[#0c1017] px-1.5 py-0.5 font-mono text-xs text-amber-300">
                *.{SITE_PROFILE.domain}
              </code>{" "}
              via Cloudflare DNS CNAMEs with{" "}
              <strong className="font-medium text-white">Full (strict)</strong>{" "}
              TLS encryption.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            <span>Cloudflare SSL: Full (strict)</span>
          </div>
        </div>

        <div className="mt-8 overflow-hidden border border-white/12 bg-[#0c1017]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#07090d] px-4 py-3 font-mono text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <Network className="h-4 w-4 text-amber-400" />
              <span>ZONE: {SITE_PROFILE.domain}</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Apex (@) → 76.76.21.21 (Vercel Anycast) · www → cname.vercel-dns.com
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02] text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3">Host / Subdomain</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Target Origin</th>
                  <th className="px-4 py-3">Platform</th>
                  <th className="px-4 py-3 text-right">Copy Target</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {visibleProjects.map((project) => {
                  const hostPrefix = project.subdomain.replace(
                    `.${SITE_PROFILE.domain}`,
                    ""
                  );
                  const copied = copiedSlug === project.slug;
                  return (
                    <tr
                      key={project.slug}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="font-semibold text-amber-300">
                          {hostPrefix}
                        </span>
                        <span className="text-slate-500">
                          .{SITE_PROFILE.domain}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="border border-white/10 bg-[#07090d] px-2 py-0.5 text-[11px] text-slate-300">
                          CNAME
                        </span>
                      </td>
                      <td className="max-w-xs truncate px-4 py-3 text-slate-200">
                        {project.cnameTarget}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-slate-400">
                        {project.hostLabel}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => copyValue(project.slug, project.cnameTarget)}
                          className="inline-flex items-center gap-1.5 border border-white/10 bg-[#07090d] px-2.5 py-1 text-[11px] text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-300"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" />
                              <span className="text-emerald-300">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#07090d] px-4 py-3">
            <p className="font-mono text-[11px] text-slate-400">
              Tip: Toggle Cloudflare proxy to DNS Only (Grey Cloud) briefly when issuing initial Vercel SSL certs, then switch to Proxied + Full (strict).
            </p>
            {PROJECTS.length > 8 && (
              <button
                type="button"
                onClick={() => setShowAllRows((prev) => !prev)}
                className="border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200 hover:border-amber-400/50 hover:text-amber-300"
              >
                {showAllRows
                  ? "Show Top 8 Records"
                  : `Show All ${PROJECTS.length} Records`}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
