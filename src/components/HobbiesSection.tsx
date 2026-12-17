"use client";

import { useEffect, useState } from "react";
import {
  Camera,
  Code2,
  Compass,
  Film,
  Gamepad2,
  Palette,
  Sparkles,
  X,
} from "lucide-react";
import {
  HOBBIES,
  HOBBY_MEDIA,
  type HobbyMediaItem,
} from "@/data/portfolio";

const HOBBY_ICONS: Record<string, typeof Code2> = {
  hackathons: Sparkles,
  "photography-travel": Camera,
  "design-typography": Palette,
  "music-gaming-fitness": Gamepad2,
};

export function HobbiesSection({
  sectionNumber = "05",
}: {
  sectionNumber?: string;
}) {
  const [activeMedia, setActiveMedia] = useState<HobbyMediaItem | null>(null);

  useEffect(() => {
    if (!activeMedia) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveMedia(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeMedia]);

  return (
    <section
      id="hobbies"
      className="border-t border-white/10 py-12 sm:py-20 lg:py-24"
      aria-labelledby="hobbies-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              {`${sectionNumber} // Beyond The Terminal`}
            </p>
            <h2
              id="hobbies-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Hobbies, Craft &amp; Field Notes
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
              What keeps me curious outside coursework and production deploys —
              from 48-hour hackathon sprints to street photography across Kolkata
              and Digha.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 border border-white/10 bg-[#0c1017] px-3 py-1.5 font-mono text-xs text-slate-300">
            <Compass className="h-3.5 w-3.5 text-amber-400" />
            <span>Off-Clock Interests</span>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {HOBBIES.map((hobby) => {
            const Icon = HOBBY_ICONS[hobby.id] ?? Code2;
            return (
              <article key={hobby.id} className="hairline-panel p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-slate-500">
                    {hobby.code}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center border border-amber-400/30 bg-amber-400/10 text-amber-300">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {hobby.title}
                </h3>

                <p className="mt-1.5 font-mono text-xs text-amber-300/90">
                  {hobby.tagline}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {hobby.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                  {hobby.highlights.map((item) => (
                    <span
                      key={item}
                      className="border border-white/10 bg-[#07090d] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 border border-white/12 bg-[#0c1017]/90">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#07090d] px-5 py-3 font-mono text-xs">
            <div className="flex items-center gap-2 text-slate-200">
              <Film className="h-4 w-4 text-amber-400" />
              <span>PHOTOGRAPHY &amp; VIDEO REEL</span>
            </div>
            <span className="text-[11px] text-slate-400">
              {HOBBY_MEDIA.length > 0
                ? `${HOBBY_MEDIA.length} Captured Moments`
                : "Real Media Gallery · Awaiting Your Selected Shots"}
            </span>
          </div>

          {HOBBY_MEDIA.length > 0 ? (
            <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
              {HOBBY_MEDIA.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveMedia(item)}
                  className="group relative overflow-hidden border border-white/10 bg-[#07090d] text-left transition-colors hover:border-amber-400/50"
                >
                  <div className="aspect-video w-full overflow-hidden bg-black">
                    {item.type === "video" ? (
                      <video
                        src={item.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.src}
                        alt={item.title}
                        className="h-full w-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                  </div>
                  <div className="p-3.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase text-amber-300">
                      <span>{item.location}</span>
                      <span className="text-slate-500">{item.capturedDate}</span>
                    </div>
                    <div className="mt-1 font-display text-sm font-semibold text-white">
                      {item.title}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 p-6 sm:grid-cols-3">
              {[
                {
                  label: "FRAME 01 // KOLKATA",
                  hint: "Drop your chosen street & city shots",
                },
                {
                  label: "FRAME 02 // DIGHA & TRAVEL",
                  hint: "Drop travel photos or short MP4 reels",
                },
                {
                  label: "FRAME 03 // HACKATHON NIGHTS",
                  hint: "Add team build & workspace snapshots",
                },
              ].map((slot) => (
                <div
                  key={slot.label}
                  className="flex flex-col justify-between border border-dashed border-white/15 bg-[#07090d]/70 p-4"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                    {slot.label}
                  </span>
                  <p className="mt-6 text-xs leading-relaxed text-slate-400">
                    {slot.hint}
                  </p>
                  <code className="mt-3 block font-mono text-[10px] text-slate-500">
                    public/hobbies/ → HOBBY_MEDIA
                  </code>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {activeMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-3 py-4 backdrop-blur-sm sm:px-4 sm:py-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeMedia.title}
          onClick={() => setActiveMedia(null)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#0c1017]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0c1017] px-4 py-3">
              <div className="truncate pr-2 font-mono text-xs text-amber-300">
                {activeMedia.location} · {activeMedia.capturedDate}
              </div>
              <button
                type="button"
                onClick={() => setActiveMedia(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 text-slate-400 hover:text-white sm:h-8 sm:w-8"
                aria-label="Close media lightbox"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-black">
              {activeMedia.type === "video" ? (
                <video
                  src={activeMedia.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[70vh] w-full"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeMedia.src}
                  alt={activeMedia.title}
                  className="max-h-[70vh] w-full object-contain"
                />
              )}
            </div>
            <div className="border-t border-white/10 p-4">
              <h3 className="font-display text-lg font-semibold text-white">
                {activeMedia.title}
              </h3>
              <p className="mt-1 text-sm text-slate-300">{activeMedia.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
