"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Code2, Copy, Mail, MapPin } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";

export function ContactFooter({
  sectionNumber = "07",
}: {
  sectionNumber?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback unavailable
    }
  }

  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-[#05070a] py-12 sm:py-20"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              {`${sectionNumber} // Connect & Collaborate`}
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Let&apos;s build resilient software together.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
              Actively seeking Software Engineering, Backend, and Full-Stack
              internships and full-time opportunities. Reach out directly for
              collaboration, architecture discussions, or project demos.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={SITE_PROFILE.links.email}
                className="inline-flex max-w-full min-h-[42px] items-center justify-center gap-2 border border-amber-400/50 bg-amber-400/15 px-4 py-2.5 font-mono text-xs font-medium text-amber-200 transition-colors hover:bg-amber-400/25 sm:w-auto"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="break-all">{SITE_PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 border border-white/15 bg-[#0c1017] px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-white/30 hover:text-white sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-4 border border-white/10 bg-[#0c1017] p-5 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-white/8 pb-3 font-mono text-xs">
              <span className="flex items-center gap-1.5 text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                {SITE_PROFILE.location}
              </span>
              <span className="text-emerald-300">{SITE_PROFILE.domain}</span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <a
                href={SITE_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-white/10 bg-[#07090d] px-3 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-amber-400/40 hover:text-amber-300"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-white/10 bg-[#07090d] px-3 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-amber-400/40 hover:text-amber-300"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-white/10 bg-[#07090d] px-3 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-amber-400/40 hover:text-amber-300"
              >
                <span>LeetCode</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 font-mono text-xs text-slate-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Code2 className="h-3.5 w-3.5 text-amber-400" />
            <span>
              {SITE_PROFILE.name} · {SITE_PROFILE.domain}
            </span>
          </div>
          <div>Built with Next.js App Router, TypeScript &amp; Tailwind CSS</div>
        </div>
      </div>
    </footer>
  );
}
