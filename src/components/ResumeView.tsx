"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Eye,
  EyeOff,
  Printer,
} from "lucide-react";
import {
  EXPERIENCE,
  HONORS_AND_CERTS,
  PROJECTS,
  RESUME_SUMMARY,
  SITE_PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";

const RESUME_PROJECTS = PROJECTS.filter((p) =>
  ["omnipitch-ai", "vyapari-sathi", "heimdall-cache", "veritas", "aegis"].includes(
    p.slug
  )
);

export function ResumeView() {
  const [showPhone, setShowPhone] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  async function copyResumeUrl() {
    try {
      const url = `${SITE_PROFILE.rootUrl}/resume`;
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  return (
    <div className="bg-architectural-grid py-8 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="no-print mb-6 flex flex-col gap-3 border border-white/12 bg-[#0c1017]/95 p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
          <Link
            href="/"
            className="inline-flex min-h-[38px] items-center gap-2 font-mono text-xs text-slate-300 transition-colors hover:text-amber-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => setShowPhone((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-white/15 bg-[#07090d] px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-white/30 hover:text-white sm:min-h-[36px]"
            >
              {showPhone ? (
                <>
                  <EyeOff className="h-3.5 w-3.5 text-amber-400" />
                  <span>Hide Phone</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5 text-amber-400" />
                  <span>Show Phone</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={copyResumeUrl}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border border-white/15 bg-[#07090d] px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-white/30 hover:text-white sm:min-h-[36px]"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Link Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy URL</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="col-span-2 inline-flex min-h-[42px] items-center justify-center gap-2 border border-amber-400/60 bg-amber-400/15 px-4 py-2 font-mono text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/25 sm:col-span-1 sm:min-h-[36px] sm:py-1.5"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

        <article className="print-sheet border border-white/15 bg-[#0c1017] p-5 sm:p-10">
          <header className="border-b border-white/12 pb-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {SITE_PROFILE.name}
                </h1>
                <p className="print-accent mt-1 font-mono text-sm text-amber-300">
                  {SITE_PROFILE.headline}
                </p>
              </div>

              <div className="print-muted font-mono text-xs text-slate-400 sm:text-right">
                <div>{SITE_PROFILE.location}</div>
                <div className="mt-0.5">{SITE_PROFILE.domain}</div>
              </div>
            </div>

            <div className="print-muted mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-slate-300">
              <a
                href={SITE_PROFILE.links.email}
                className="break-all underline decoration-white/20 underline-offset-4 hover:text-amber-300"
              >
                {SITE_PROFILE.email}
              </a>
              {showPhone && <span>{SITE_PROFILE.phone}</span>}
              <a
                href={SITE_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/20 underline-offset-4 hover:text-amber-300"
              >
                github.com/{SITE_PROFILE.handle}
              </a>
              <a
                href={SITE_PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/20 underline-offset-4 hover:text-amber-300"
              >
                linkedin.com/in/heyitsachin
              </a>
              <a
                href={SITE_PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/20 underline-offset-4 hover:text-amber-300"
              >
                leetcode.com/u/{SITE_PROFILE.handle}
              </a>
            </div>
          </header>

          <section className="mt-6">
            <h2 className="print-accent font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
              Professional Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              {RESUME_SUMMARY}
            </p>
          </section>

          <section className="mt-6 border-t border-white/10 pt-5">
            <h2 className="print-accent font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
              Education
            </h2>
            <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  {SITE_PROFILE.education.institution}
                </h3>
                <p className="print-muted text-sm text-slate-300">
                  {SITE_PROFILE.education.degree}
                </p>
              </div>
              <div className="print-muted font-mono text-xs text-slate-400 sm:text-right">
                <div>{SITE_PROFILE.education.period}</div>
                <div>{SITE_PROFILE.education.location}</div>
              </div>
            </div>
            <p className="print-muted mt-2 text-xs leading-relaxed text-slate-400">
              <strong className="text-slate-200">Relevant Coursework:</strong>{" "}
              {SITE_PROFILE.education.coursework.join(" · ")}
            </p>
          </section>

          <section className="mt-6 border-t border-white/10 pt-5">
            <h2 className="print-accent font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
              Experience
            </h2>
            <div className="mt-3 space-y-5">
              {EXPERIENCE.map((exp) => (
                <div key={`${exp.company}-${exp.role}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {exp.role}
                      </h3>
                      <p className="print-muted text-xs text-slate-300">
                        {exp.company}
                        {exp.organizationNote ? ` (${exp.organizationNote})` : ""}
                      </p>
                    </div>
                    <div className="print-muted font-mono text-xs text-slate-400 sm:text-right">
                      <span>{exp.period}</span> · <span>{exp.location}</span>
                    </div>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-300">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 bg-amber-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 border-t border-white/10 pt-5">
            <h2 className="print-accent font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
              Key Engineering Projects
            </h2>
            <div className="mt-3 space-y-4">
              {RESUME_PROJECTS.map((proj) => (
                <div key={proj.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/projects/${proj.slug}`}
                        className="font-display text-base font-semibold text-white hover:text-amber-300"
                      >
                        {proj.name}
                      </Link>
                      <span className="print-muted font-mono text-[11px] text-amber-300">
                        ({proj.subdomain})
                      </span>
                    </div>
                    <div className="no-print flex items-center gap-2 font-mono text-[11px]">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-400 hover:text-white"
                        >
                          GitHub ↗
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-amber-300 hover:text-amber-200"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {proj.tagline}
                  </p>
                  <p className="print-muted mt-1 font-mono text-[11px] text-slate-400">
                    <span className="text-slate-200">{proj.impactMetric}</span> ·{" "}
                    {proj.stack.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 border-t border-white/10 pt-5">
            <h2 className="print-accent font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
              Technical Skills
            </h2>
            <div className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
              {SKILL_GROUPS.map((group) => (
                <div key={group.domain}>
                  <span className="font-mono font-semibold text-white">
                    {group.domain}:
                  </span>{" "}
                  <span className="print-muted">{group.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="print-accent font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
                Honors &amp; Certifications
              </h2>
              <Link
                href="/certificates"
                className="no-print font-mono text-[11px] text-amber-300 hover:text-amber-200"
              >
                View Gallery →
              </Link>
            </div>
            <ul className="mt-2.5 grid gap-2 text-xs leading-relaxed text-slate-300 sm:grid-cols-2">
              {HONORS_AND_CERTS.map((cert) => (
                <li key={cert.title}>
                  <span className="font-semibold text-white">{cert.title}</span>{" "}
                  <span className="print-muted text-slate-400">
                    — {cert.issuer} ({cert.detail})
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
