import Link from "next/link";
import { ArrowLeft, Globe } from "lucide-react";
import { PortfolioShell } from "@/components/PortfolioShell";
import { SITE_PROFILE } from "@/data/portfolio";

export default function NotFoundPage() {
  return (
    <PortfolioShell>
      <section className="bg-architectural-grid flex min-h-[70vh] items-center justify-center px-4 py-20">
        <div className="max-w-md border border-white/12 bg-[#0c1017] p-8 text-center">
          <div className="mx-auto inline-flex items-center gap-2 border border-amber-400/35 bg-amber-400/10 px-3 py-1 font-mono text-xs text-amber-300">
            <Globe className="h-3.5 w-3.5" />
            <span>404 // ROUTE_NOT_MAPPED</span>
          </div>
          <h1 className="mt-5 font-display text-2xl font-semibold text-white">
            Endpoint Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            This path does not exist on {SITE_PROFILE.domain}. Jump back to the
            subdomain directory or press ⌘K to search projects.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 border border-amber-400/50 bg-amber-400/15 px-4 py-2 font-mono text-xs text-amber-200 hover:bg-amber-400/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to {SITE_PROFILE.domain}</span>
          </Link>
        </div>
      </section>
    </PortfolioShell>
  );
}
