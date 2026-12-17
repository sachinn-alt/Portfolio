import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Award, FileText, Layers, Terminal } from "lucide-react";
import { CertificatesSection } from "@/components/CertificatesSection";
import { ContactFooter } from "@/components/ContactFooter";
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
      <section className="bg-architectural-grid relative overflow-hidden py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 border border-white/12 bg-[#0c1017] px-3 py-1.5 font-mono text-[11px] text-slate-300 sm:text-xs">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                <span>{SITE_PROFILE.availability}</span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-6xl">
                {SITE_PROFILE.name}
              </h1>

              <p className="mt-2.5 font-mono text-xs leading-relaxed text-amber-300 sm:mt-3 sm:text-base">
                {SITE_PROFILE.headline}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
                {SITE_PROFILE.subheadline}
              </p>

              <div className="mt-7 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 border border-amber-400/60 bg-amber-400/15 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-amber-200 transition-colors hover:bg-amber-400/25 sm:py-2.5"
                >
                  <Layers className="h-4 w-4 shrink-0" />
                  <span>Explore {PROJECTS.length} Subdomains</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" />
                </Link>

                <div className="grid grid-cols-2 gap-2.5 sm:contents">
                  <Link
                    href="/resume"
                    className="inline-flex items-center justify-center gap-2 border border-white/15 bg-[#0c1017] px-4 py-3 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-amber-400/50 hover:text-amber-200 sm:px-5 sm:py-2.5"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>Interactive CV</span>
                  </Link>

                  <Link
                    href="/certificates"
                    className="inline-flex items-center justify-center gap-2 border border-white/15 bg-[#0c1017] px-4 py-3 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white sm:px-5 sm:py-2.5"
                  >
                    <Award className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>Certificates</span>
                  </Link>
                </div>

                <a
                  href={SITE_PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 border border-white/10 px-4 py-3 font-mono text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-white sm:py-2.5"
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

            <div className="min-w-0 lg:col-span-5">
              <HeroRouterPanel />
            </div>
          </div>
        </div>
      </section>

      <SubdomainDirectory />
      <ExperienceSection />
      <CertificatesSection sectionNumber="04" />
      <HobbiesSection sectionNumber="05" />
      <ContactFooter sectionNumber="06" />
    </PortfolioShell>
  );
}
