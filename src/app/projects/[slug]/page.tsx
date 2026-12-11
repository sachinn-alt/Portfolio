import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  Globe,
  Network,
  Server,
} from "lucide-react";
import { ContactFooter } from "@/components/ContactFooter";
import { CopyTextButton } from "@/components/CopyTextButton";
import { PortfolioShell } from "@/components/PortfolioShell";
import { PROJECTS, SITE_PROFILE } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.name} (${project.subdomain})`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) {
    notFound();
  }

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];
  const hostPrefix = project.subdomain.replace(`.${SITE_PROFILE.domain}`, "");

  return (
    <PortfolioShell>
      <article className="bg-architectural-grid py-12 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-300 transition-colors hover:text-amber-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {SITE_PROFILE.domain} Subdomain Directory</span>
          </Link>

          <header className="mt-8 border border-white/12 bg-[#0c1017]/95 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 border border-amber-400/35 bg-amber-400/10 px-3 py-1 font-mono text-xs text-amber-200">
                <Globe className="h-3.5 w-3.5 text-amber-400" />
                <span>{project.subdomain}</span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="border border-white/10 bg-[#07090d] px-2.5 py-1 text-slate-300">
                  {project.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1 uppercase ${
                    project.status === "live"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : "border-sky-500/30 bg-sky-500/10 text-sky-300"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      project.status === "live" ? "bg-emerald-400" : "bg-sky-400"
                    }`}
                  />
                  {project.status === "live" ? "Live Upstream" : "Staged"}
                </span>
              </div>
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {project.name}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">
              {project.tagline}
            </p>

            <div className="mt-5 border-l-2 border-amber-400 bg-[#07090d] px-4 py-3 font-mono text-xs text-amber-200 sm:text-sm">
              {project.impactMetric}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-amber-400/60 bg-amber-400/15 px-4 py-2 font-mono text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/25"
                >
                  <span>Open Live Deployment</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#07090d] px-4 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <GitBranch className="h-4 w-4" />
                  <span>View Repository</span>
                </a>
              )}
            </div>
          </header>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <section className="hairline-panel p-6">
                <h2 className="font-mono text-xs uppercase tracking-widest text-amber-400">
                  Overview &amp; Problem Space
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                  {project.summary}
                </p>
              </section>

              <section className="hairline-panel p-6">
                <h2 className="font-mono text-xs uppercase tracking-widest text-amber-400">
                  Engineering &amp; Architecture Highlights
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                  {project.architectureHighlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-amber-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <section className="hairline-panel p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400">
                  <Network className="h-4 w-4" />
                  <span>Subdomain DNS Routing</span>
                </div>

                <div className="mt-4 space-y-2 border border-white/10 bg-[#07090d] p-4 font-mono text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">TYPE</span>
                    <span className="text-white">CNAME</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">NAME</span>
                    <span className="text-amber-300">{hostPrefix}</span>
                  </div>
                  <div className="flex flex-col gap-1 border-t border-white/8 pt-2">
                    <span className="text-slate-500">TARGET</span>
                    <span className="break-all text-slate-200">
                      {project.cnameTarget}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 border-t border-white/8 pt-2">
                    <span className="text-slate-500">HOST</span>
                    <span className="text-slate-300">{project.hostLabel}</span>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  {project.dnsNote}
                </p>

                <div className="mt-4">
                  <CopyTextButton
                    value={project.cnameTarget}
                    label="Copy CNAME Target"
                  />
                </div>
              </section>

              <section className="hairline-panel p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400">
                  <Server className="h-4 w-4" />
                  <span>Technology Stack</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/10 bg-[#07090d] px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            </aside>
          </div>

          <nav
            className="mt-10 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
            aria-label="Adjacent project navigation"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="hairline-panel flex items-center justify-between p-4 transition-colors hover:border-amber-400/40"
            >
              <div>
                <div className="font-mono text-[11px] uppercase text-slate-500">
                  Previous Subdomain
                </div>
                <div className="mt-1 font-display text-base font-semibold text-white">
                  {prevProject.name}
                </div>
                <div className="font-mono text-xs text-amber-300">
                  {prevProject.subdomain}
                </div>
              </div>
              <ArrowLeft className="h-4 w-4 text-slate-400" />
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="hairline-panel flex items-center justify-between p-4 text-right transition-colors hover:border-amber-400/40"
            >
              <ArrowRight className="h-4 w-4 text-slate-400" />
              <div>
                <div className="font-mono text-[11px] uppercase text-slate-500">
                  Next Subdomain
                </div>
                <div className="mt-1 font-display text-base font-semibold text-white">
                  {nextProject.name}
                </div>
                <div className="font-mono text-xs text-amber-300">
                  {nextProject.subdomain}
                </div>
              </div>
            </Link>
          </nav>
        </div>
      </article>
      <ContactFooter />
    </PortfolioShell>
  );
}
