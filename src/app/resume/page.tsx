import type { Metadata } from "next";
import { ContactFooter } from "@/components/ContactFooter";
import { PortfolioShell } from "@/components/PortfolioShell";
import { ResumeView } from "@/components/ResumeView";
import { SITE_PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume",
  description: `Interactive resume & print-to-PDF CV for ${SITE_PROFILE.name} (${SITE_PROFILE.domain}).`,
};

export default function ResumePage() {
  return (
    <PortfolioShell>
      <ResumeView />
      <div className="no-print">
        <ContactFooter />
      </div>
    </PortfolioShell>
  );
}
