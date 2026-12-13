import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CertificatesSection } from "@/components/CertificatesSection";
import { ContactFooter } from "@/components/ContactFooter";
import { PortfolioShell } from "@/components/PortfolioShell";
import { SITE_PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Certificates Gallery",
  description: `Verified certifications, internships, and hackathon honors for ${SITE_PROFILE.name}.`,
};

export default function CertificatesPage() {
  return (
    <PortfolioShell>
      <div className="bg-architectural-grid">
        <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-300 transition-colors hover:text-amber-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to {SITE_PROFILE.domain}</span>
          </Link>
        </div>
        <CertificatesSection fullPage sectionNumber="01" />
      </div>
      <ContactFooter />
    </PortfolioShell>
  );
}
