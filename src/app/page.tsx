import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, FileText, Globe, Layers, Terminal } from "lucide-react";
import { CertificatesSection } from "@/components/CertificatesSection";
import { ContactFooter } from "@/components/ContactFooter";
import { DnsTopologySection } from "@/components/DnsTopologySection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroRouterPanel } from "@/components/HeroRouterPanel";
import { HobbiesSection } from "@/components/HobbiesSection";
import { PortfolioShell } from "@/components/PortfolioShell";
import { SubdomainDirectory } from "@/components/SubdomainDirectory";
import { PROJECTS, SITE_PROFILE } from "@/data/portfolio";

export default function HomePage() {
  const liveCount = PROJECTS.filter((p) => p.status === "live").length;

  return (
    <PortfolioShell>
      <section className="bg-architectural-grid relative overflow-hidden py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 border border-white/12 bg-[#0c1017] px-3 py-1.5 font-mono text-xs text-slate-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{SITE_PROFILE.availability}</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {SITE_PROFILE.name}
              </h1>

              <p className="mt-3 font-mono text-sm text-amber-300 sm:text-base">
                {SITE_PROFILE.headline}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {SITE_PROFILE.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="#projects"
                  className="inline-flex items-center gap-2 border border-amber-400/60 bg-amber-400/15 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-200 transition-colors hover:bg-amber-400/25"
                >
                  <Layers className="h-4 w-4" />
                  <span>Explore {PROJECTS.length} Subdomains</span>
                  <ArrowDownRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#0c1017] px-5 py-2.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/50 hover:text-amber-200"
                >
                  <FileText className="h-4 w-4 text-amber-400" />
                  <span>Interactive CV</span>
                </Link>

                <Link
                  href="#topology"
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#0c1017] px-5 py-2.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Globe className="h-4 w-4 text-amber-400" />
                  <span>DNS Control Plane</span>
                </Link>

                <a
                  href={SITE_PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/10 px-4 py-2.5 font-mono text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Root Domain
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-white">
                    {SITE_PROFILE.domain}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Live Cloud Apps
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-emerald-300">
                    {liveCount} Deployed
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    Quick Launcher
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 font-mono text-sm text-amber-300">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>Press ⌘K or /</span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <HeroRouterPanel />
            </div>
          </div>
        </div>
      </section>

      <SubdomainDirectory />
      <ExperienceSection />
      <CertificatesSection sectionNumber="04" />
      <HobbiesSection sectionNumber="05" />
      <DnsTopologySection sectionNumber="06" />
      <ContactFooter sectionNumber="07" />
    </PortfolioShell>
  );
}
