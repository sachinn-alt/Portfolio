"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Copy, Check, FileText, Gamepad2, Globe, Search, X } from "lucide-react";
import { PROJECTS, SITE_PROFILE } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenPlayground?: () => void;
}

interface QuickEntry {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  href: string;
  action?: "playground";
  status?: "live" | "staged";
  liveUrl?: string;
}

const PAGE_ENTRIES: QuickEntry[] = [
  {
    id: "action-playground",
    title: "Off-Clock Playground (Arcade · Lo-Fi · Gravity)",
    badge: "Press G",
    subtitle: "Play Cyber Snake, 2048, 16-step Lo-Fi Synth, or Gravity Sandbox",
    href: "#playground",
    action: "playground",
  },
  {
    id: "route-resume",
    title: "Interactive Resume & Print-to-PDF",
    badge: "/resume",
    subtitle: "1-page printable CV, experience, coursework & technical skills",
    href: "/resume",
  },
  {
    id: "route-certificates",
    title: "Certificates & Recognition Gallery",
    badge: "/certificates",
    subtitle: "IIT Madras NPTEL, IIT Bombay, IBM SkillsBuild, BharatCares & Codex Hackathon",
    href: "/certificates",
  },
  {
    id: "route-hobbies",
    title: "Hobbies & Media Reel",
    badge: "/#hobbies",
    subtitle: "Hackathons, Kolkata & Digha photography, UI design, music & gaming",
    href: "/#hobbies",
  },
];

export function CommandPalette({ open, onClose, onOpenPlayground }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filtered = useMemo<QuickEntry[]>(() => {
    const q = query.trim().toLowerCase();
    const projectEntries: QuickEntry[] = PROJECTS.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subdomain.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.stack.some((tech) => tech.toLowerCase().includes(q))
    ).map((p) => ({
      id: p.slug,
      title: p.name,
      badge: p.subdomain,
      subtitle: p.tagline,
      href: `/projects/${p.slug}`,
      status: p.status,
      liveUrl: p.liveUrl,
    }));

    const routeEntries = PAGE_ENTRIES.filter(
      (r) =>
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.badge.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q)
    );

    return q ? [...routeEntries, ...projectEntries] : [...routeEntries, ...projectEntries];
  }, [query]);

  const activeIndex =
    filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        const item = filtered[activeIndex];
        onClose();
        if (item.action === "playground" && onOpenPlayground) {
          onOpenPlayground();
        } else {
          router.push(item.href);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filtered, activeIndex, onClose, router, onOpenPlayground]);

  if (!open) return null;

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-3 pt-4 backdrop-blur-sm sm:px-4 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Subdomain quick launcher"
      onClick={onClose}
    >
      <div
        className="flex max-h-[86dvh] w-full max-w-2xl flex-col border border-white/15 bg-[#0c1017] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-amber-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Jump to /resume, certificates, or subdomain..."
            className="w-full bg-transparent font-mono text-base text-white placeholder:text-slate-500 focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 text-slate-400 hover:text-white sm:h-7 sm:w-7"
            aria-label="Close launcher"
          >
            <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-white/5 sm:max-h-80">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-slate-400">
              No subdomains match &quot;{query}&quot;.
            </div>
          ) : (
            filtered.map((entry, idx) => {
              const active = idx === activeIndex;
              return (
                <div
                  key={entry.id}
                  className={`flex items-center justify-between gap-3 px-4 py-3 transition-colors ${
                    active ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                  }`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      if (entry.action === "playground" && onOpenPlayground) {
                        onOpenPlayground();
                      } else {
                        router.push(entry.href);
                      }
                    }}
                    className="flex min-w-0 flex-1 flex-col text-left"
                  >
                    <div className="flex items-center gap-2">
                      {entry.action === "playground" ? (
                        <Gamepad2 className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                      ) : !entry.status ? (
                        <FileText className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                      ) : null}
                      <span className="font-medium text-sm text-white">
                        {entry.title}
                      </span>
                      <span className="border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                        {entry.badge}
                      </span>
                    </div>
                    <span className="mt-0.5 truncate text-xs text-slate-400">
                      {entry.subtitle}
                    </span>
                  </button>

                  <div className="flex shrink-0 items-center gap-2">
                    {entry.status && (
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase ${
                          entry.status === "live"
                            ? "text-emerald-300"
                            : "text-sky-300"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            entry.status === "live"
                              ? "bg-emerald-400"
                              : "bg-sky-400"
                          }`}
                        />
                        {entry.status}
                      </span>
                    )}

                    {entry.liveUrl && (
                      <a
                        href={entry.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="border border-white/12 bg-white/[0.04] p-1.5 text-slate-300 hover:border-amber-400/50 hover:text-amber-300"
                        title={`Open ${entry.title} live`}
                        aria-label={`Open ${entry.title} live deployment`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#07090d] px-4 py-2.5 font-mono text-[11px] text-slate-400">
          <div className="hidden items-center gap-3 sm:flex">
            <span>↑↓ Navigate</span>
            <span>↵ Case Study</span>
            <span>ESC Close</span>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-amber-300"
          >
            {copiedEmail ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                <span className="text-emerald-300">Copied {SITE_PROFILE.email}</span>
              </>
            ) : (
              <>
                <Globe className="h-3 w-3 text-amber-400" />
                <Copy className="h-3 w-3" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
