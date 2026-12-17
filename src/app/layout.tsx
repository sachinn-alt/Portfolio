import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SITE_PROFILE } from "@/data/portfolio";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07090d",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_PROFILE.rootUrl),
  title: {
    default: `${SITE_PROFILE.name} — ${SITE_PROFILE.domain}`,
    template: `%s · ${SITE_PROFILE.domain}`,
  },
  description: SITE_PROFILE.subheadline,
  keywords: [
    "Sachin Kumar Singh",
    "iamsachin.tech",
    "Software Engineer Portfolio",
    "Full-Stack Engineer",
    "FastAPI",
    "Next.js",
    "Distributed Systems",
    "Applied AI",
  ],
  authors: [{ name: SITE_PROFILE.name, url: SITE_PROFILE.rootUrl }],
  openGraph: {
    type: "website",
    url: SITE_PROFILE.rootUrl,
    title: `${SITE_PROFILE.name} | ${SITE_PROFILE.domain}`,
    description: SITE_PROFILE.subheadline,
    siteName: SITE_PROFILE.domain,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_PROFILE.name} | ${SITE_PROFILE.domain}`,
    description: SITE_PROFILE.subheadline,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#07090d] text-[#f4f5f7]">
        {children}
      </body>
    </html>
  );
}
