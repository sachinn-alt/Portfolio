"use client";

import Link from "next/link";
import { useState } from "react";
import { Gamepad2, Menu, Search, Terminal, X } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";

interface NavbarProps {
  onOpenCommandPalette?: () => void;
  onOpenPlayground?: () => void;
}

const NAV_ITEMS = [
  { label: "Projects", href: "/#projects" },
  { label: "Resume", href: "/resume" },
  { label: "Certificates", href: "/#certificates" },
  { label: "Hobbies", href: "/#hobbies" },
  { label: "Contact", href: "/#contact" },
] as const;

export function Navbar({ onOpenCommandPalette, onOpenPlayground }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/10 bg-[#07090d]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-sm font-medium tracking-tight text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-white/15 bg-[#0c1017] font-mono text-xs font-semibold text-amber-400 transition-colors group-hover:border-amber-400/60">
            SK
          </span>
          <span className="flex items-center gap-2 font-mono text-xs sm:text-sm">
            <span className="text-slate-100">{SITE_PROFILE.domain}</span>
            <span className="hidden items-center gap-1.5 border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-emerald-300 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Hub
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-300 transition-colors hover:text-amber-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {onOpenPlayground && (
            <button
              type="button"
              onClick={onOpenPlayground}
              className="inline-flex h-10 items-center gap-1.5 border border-white/12 bg-[#0c1017] px-2.5 font-mono text-xs text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-300 sm:h-9 sm:px-3"
              aria-label="Open interactive playground"
              title="Off-Clock Playground (G)"
            >
              <Gamepad2 className="h-4 w-4 text-amber-400 sm:h-3.5 sm:w-3.5" />
              <span className="hidden lg:inline">Play</span>
            </button>
          )}

          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex h-10 items-center gap-2 border border-white/12 bg-[#0c1017] px-3 font-mono text-xs text-slate-300 transition-colors hover:border-amber-400/50 hover:text-white sm:h-9"
              aria-label="Open subdomain quick launcher"
            >
              <Search className="h-4 w-4 text-amber-400 sm:h-3.5 sm:w-3.5" />
              <span className="hidden sm:inline">Subdomains</span>
              <kbd className="hidden border border-white/15 bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400 sm:inline">
                ⌘K
              </kbd>
            </button>
          )}

          <a
            href={SITE_PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 font-mono text-xs font-medium text-amber-300 transition-colors hover:bg-amber-400/20 sm:inline-flex"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>@{SITE_PROFILE.handle}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/12 bg-[#0c1017] text-slate-300 md:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-[#07090d] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-white/5 text-sm text-slate-200 hover:text-amber-300"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-wrap gap-2">
              {onOpenCommandPalette && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 border border-white/12 bg-[#0c1017] px-3 font-mono text-xs text-slate-200"
                >
                  <Search className="h-3.5 w-3.5 text-amber-400" />
                  <span>Quick Search</span>
                </button>
              )}
              <a
                href={SITE_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 border border-amber-400/40 bg-amber-400/10 px-3 font-mono text-xs text-amber-300"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span>@{SITE_PROFILE.handle} ↗</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
