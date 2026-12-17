"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
} from "@/data/portfolio";

const CERT_CATEGORIES: Array<"All" | CertificateCategory> = [
  "All",
  "Internships & Hackathons",
  "Cloud & AI",
  "Core CS & ML",
];

export function CertificatesSection({
  fullPage = false,
  sectionNumber = "04",
}: {
  fullPage?: boolean;
  sectionNumber?: string;
}) {
  const [category, setCategory] = useState<"All" | CertificateCategory>("All");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CERTIFICATES.filter((cert) => {
      if (category !== "All" && cert.category !== category) return false;
      if (!q) return true;
      return (
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        (cert.credentialId?.toLowerCase().includes(q) ?? false) ||
        cert.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const displayed = fullPage ? filtered : filtered.slice(0, 6);

  useEffect(() => {
    if (!selectedCert) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelectedCert(null);
      } else if (e.key === "ArrowRight" && filtered.length > 1 && selectedCert) {
        const idx = filtered.findIndex((c) => c.id === selectedCert.id);
        if (idx !== -1) setSelectedCert(filtered[(idx + 1) % filtered.length]);
      } else if (e.key === "ArrowLeft" && filtered.length > 1 && selectedCert) {
        const idx = filtered.findIndex((c) => c.id === selectedCert.id);
        if (idx !== -1) {
          setSelectedCert(filtered[(idx - 1 + filtered.length) % filtered.length]);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert, filtered]);

  async function copyCredential(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard blocked
    }
  }

  function stepModal(delta: number) {
    if (!selectedCert || filtered.length === 0) return;
    const idx = filtered.findIndex((c) => c.id === selectedCert.id);
    if (idx === -1) return;
    setSelectedCert(filtered[(idx + delta + filtered.length) % filtered.length]);
  }

  return (
    <section
      id="certificates"
      className={fullPage ? "py-10 sm:py-20" : "border-t border-white/10 py-12 sm:py-20 lg:py-24"}
      aria-labelledby="certificates-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              {`${sectionNumber} // Verified Credentials & Awards`}
            </p>
            <h2
              id="certificates-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Certificates &amp; Recognition Gallery
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              Proctored IIT certifications, industry cloud &amp; AI specializations,
              internships, and hackathon honors — click any credential to inspect
              full details or copy its credential ID.
            </p>
          </div>

          {!fullPage && (
            <Link
              href="/certificates"
              className="inline-flex items-center gap-2 self-start border border-white/15 bg-[#0c1017] px-4 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-amber-400/50 hover:text-amber-300 md:self-auto"
            >
              <span>All {CERTIFICATES.length} Credentials</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-3 border border-white/10 bg-[#0c1017]/90 p-3.5 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Certificate categories"
          >
            {CERT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[38px] shrink-0 border px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? "border-amber-400/60 bg-amber-400/15 text-amber-200"
                      : "border-white/10 bg-[#07090d] text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search issuer, skill, or ID..."
              aria-label="Filter certificates"
              className="min-h-[40px] w-full border border-white/12 bg-[#07090d] py-2 pl-9 pr-3 font-mono text-base text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none sm:min-h-[36px] sm:py-1.5 sm:text-xs"
            />
          </div>
        </div>

        {displayed.length === 0 ? (
          <div className="mt-8 border border-white/10 bg-[#0c1017] p-10 text-center">
            <p className="font-mono text-sm text-slate-300">
              No certificates match those filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="mt-4 border border-amber-400/40 bg-amber-400/10 px-4 py-2 font-mono text-xs text-amber-200 hover:bg-amber-400/20"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {displayed.map((cert) => {
              const isCopied = copiedId === cert.id;
              return (
                <article
                  key={cert.id}
                  className="hairline-panel group flex flex-col justify-between p-5 transition-colors"
                >
                  <div>
                    <div className="relative mb-4 flex h-36 flex-col justify-between overflow-hidden border border-white/10 bg-[#07090d] p-4">
                      {cert.imagePath ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={cert.imagePath}
                          alt={`${cert.title} certificate`}
                          className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <>
                          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            <span className="inline-flex items-center gap-1.5 text-amber-300">
                              <ShieldCheck className="h-3.5 w-3.5" />
                              <span>{cert.category}</span>
                            </span>
                            <span>{cert.issued}</span>
                          </div>
                          <div>
                            <div className="font-mono text-[11px] text-slate-400">
                              {cert.issuer}
                            </div>
                            <div className="mt-1 line-clamp-2 font-display text-sm font-semibold text-white">
                              {cert.title}
                            </div>
                          </div>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        aria-label={`Inspect ${cert.title}`}
                        className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 border border-white/15 bg-[#0c1017]/90 px-2 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-sm transition-colors hover:border-amber-400/60 hover:text-amber-300"
                      >
                        <Expand className="h-3 w-3" />
                        <span>Inspect</span>
                      </button>
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-semibold leading-snug text-white group-hover:text-amber-300">
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="text-left"
                        >
                          {cert.title}
                        </button>
                      </h3>
                    </div>

                    <p className="mt-1 font-mono text-[11px] text-amber-300/90">
                      {cert.issuer} · {cert.issued}
                    </p>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                      {cert.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cert.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3.5">
                    {cert.credentialId ? (
                      <button
                        type="button"
                        onClick={() => copyCredential(cert.id, cert.credentialId!)}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300 hover:text-amber-300"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            <span className="text-emerald-300">ID Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3 text-amber-400" />
                            <span>{cert.credentialId}</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                        <Award className="h-3 w-3 text-amber-400" />
                        <span>Verified Record</span>
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="font-mono text-[11px] text-amber-300 hover:text-amber-200"
                    >
                      View →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-3 py-4 backdrop-blur-sm sm:px-4 sm:py-6"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#0c1017] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0c1017] px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
                <Award className="h-4 w-4 shrink-0" />
                <span>CREDENTIAL INSPECTOR</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="flex h-9 w-9 items-center justify-center border border-white/10 text-slate-400 hover:text-white sm:h-8 sm:w-8"
                aria-label="Close certificate preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              {selectedCert.imagePath ? (
                <div className="mb-5 overflow-hidden border border-white/12 bg-[#07090d]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedCert.imagePath}
                    alt={`${selectedCert.title} certificate scan`}
                    className="max-h-80 w-full object-contain"
                  />
                </div>
              ) : (
                <div className="mb-5 border border-amber-400/25 bg-[#07090d] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    <span className="text-amber-300">{selectedCert.issuer}</span>
                    <span>{selectedCert.issued}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                    {selectedCert.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                    <Camera className="h-3.5 w-3.5 text-amber-400" />
                    <span>
                      Certificate image slot ready — add image under{" "}
                      <code className="text-slate-200">public/certificates/</code> anytime.
                    </span>
                  </div>
                </div>
              )}

              <p className="text-sm leading-relaxed text-slate-300">
                {selectedCert.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedCert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-white/10 bg-[#07090d] px-2.5 py-1 font-mono text-xs text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  {selectedCert.credentialId && (
                    <button
                      type="button"
                      onClick={() =>
                        copyCredential(selectedCert.id, selectedCert.credentialId!)
                      }
                      className="inline-flex items-center gap-1.5 border border-white/15 bg-[#07090d] px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-amber-400/50 hover:text-amber-300"
                    >
                      {copiedId === selectedCert.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copied ID</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-amber-400" />
                          <span>ID: {selectedCert.credentialId}</span>
                        </>
                      )}
                    </button>
                  )}

                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-amber-400/50 bg-amber-400/15 px-3 py-1.5 font-mono text-xs text-amber-200 hover:bg-amber-400/25"
                    >
                      <span>Verify Online</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                {filtered.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepModal(-1)}
                      className="inline-flex items-center gap-1 border border-white/12 bg-[#07090d] px-2.5 py-1.5 font-mono text-xs text-slate-300 hover:border-white/30 hover:text-white"
                      aria-label="Previous certificate"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepModal(1)}
                      className="inline-flex items-center gap-1 border border-white/12 bg-[#07090d] px-2.5 py-1.5 font-mono text-xs text-slate-300 hover:border-white/30 hover:text-white"
                      aria-label="Next certificate"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
