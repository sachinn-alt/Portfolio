"use client";

import { useEffect, useRef, useState } from "react";
import { Flame, Gamepad2, Minus, Music2, RotateCcw } from "lucide-react";
import { soundEngine } from "@/lib/sound-engine";

type PetMood = "idle" | "scrolling" | "happy" | "sleeping" | "chaos";

const PET_LINES = [
  "purr.exe running",
  "200 OK // comfy",
  "try ↑↑↓↓←→←→BA",
  "nice scroll speed",
  "petting boosts FPS",
  "zero bugs spotted",
];

interface PixelCompanionProps {
  onOpenPlayground: () => void;
  chaosActive: boolean;
  onTriggerChaos: () => void;
  onResetChaos: () => void;
  lofiPlaying: boolean;
  onToggleLofi: () => void;
}

export function PixelCompanion({
  onOpenPlayground,
  chaosActive,
  onTriggerChaos,
  onResetChaos,
  lofiPlaying,
  onToggleLofi,
}: PixelCompanionProps) {
  const [mood, setMood] = useState<PetMood>("idle");
  const [collapsed, setCollapsed] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [pets, setPets] = useState(0);
  const idleTimerRef = useRef<number | null>(null);
  const bubbleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    function bumpActivity(nextMood: PetMood) {
      setMood((cur) => (cur === "happy" ? cur : nextMood));
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => {
        setMood("sleeping");
      }, 14000);
    }

    function onScroll() {
      bumpActivity("scrolling");
      window.setTimeout(() => {
        setMood((cur) => (cur === "scrolling" ? "idle" : cur));
      }, 700);
    }

    idleTimerRef.current = window.setTimeout(() => {
      setMood("sleeping");
    }, 14000);

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  const effectiveMood: PetMood = chaosActive ? "chaos" : mood;

  function handlePet() {
    soundEngine.playPetChirp();
    setMood("happy");
    setPets((p) => p + 1);
    setBubble(PET_LINES[pets % PET_LINES.length]);

    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => setMood("sleeping"), 14000);

    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => {
      setBubble(null);
      setMood((cur) => (cur === "happy" ? "idle" : cur));
    }, 2200);
  }

  if (collapsed) {
    return (
      <div className="no-print fixed right-3 bottom-3 z-40 sm:right-5 sm:bottom-5">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="inline-flex h-10 items-center gap-2 border border-white/15 bg-[#0c1017]/95 px-3 font-mono text-xs text-amber-300 shadow-lg backdrop-blur-md hover:border-amber-400/60"
          aria-label="Open Byte companion and playground dock"
        >
          <Gamepad2 className="h-4 w-4" />
          <span>Playground</span>
        </button>
      </div>
    );
  }

  return (
    <div className="no-print fixed right-3 bottom-3 z-40 flex flex-col items-end gap-2 sm:right-5 sm:bottom-5">
      {bubble && (
        <div className="border border-amber-400/40 bg-[#0c1017]/95 px-2.5 py-1 font-mono text-[11px] text-amber-200 shadow-lg backdrop-blur-sm">
          {bubble}
        </div>
      )}

      <div className="flex items-center gap-1.5 border border-white/15 bg-[#0c1017]/95 p-1.5 shadow-2xl backdrop-blur-md">
        <button
          type="button"
          onClick={handlePet}
          className="group relative flex h-10 w-10 items-center justify-center border border-white/10 bg-[#07090d] transition-colors hover:border-amber-400/50"
          title="Pet Byte (the pixel cyber-cat)"
          aria-label="Pet Byte pixel companion"
        >
          <svg
            viewBox="0 0 16 16"
            className={`h-7 w-7 ${effectiveMood === "chaos" ? "animate-bounce" : ""}`}
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            {/* Ears */}
            <rect x="2" y="2" width="2" height="2" fill="#f59e0b" />
            <rect x="12" y="2" width="2" height="2" fill="#f59e0b" />
            <rect x="3" y="3" width="1" height="1" fill="#fde68a" />
            <rect x="12" y="3" width="1" height="1" fill="#fde68a" />
            {/* Head */}
            <rect x="2" y="4" width="12" height="8" fill="#1e293b" />
            <rect x="3" y="12" width="10" height="2" fill="#1e293b" />
            {/* Eyes */}
            {effectiveMood === "sleeping" ? (
              <>
                <rect x="4" y="7" width="3" height="1" fill="#94a3b8" />
                <rect x="9" y="7" width="3" height="1" fill="#94a3b8" />
              </>
            ) : effectiveMood === "happy" ? (
              <>
                <rect x="4" y="6" width="1" height="1" fill="#10b981" />
                <rect x="5" y="7" width="1" height="1" fill="#10b981" />
                <rect x="6" y="6" width="1" height="1" fill="#10b981" />
                <rect x="9" y="6" width="1" height="1" fill="#10b981" />
                <rect x="10" y="7" width="1" height="1" fill="#10b981" />
                <rect x="11" y="6" width="1" height="1" fill="#10b981" />
              </>
            ) : (
              <>
                <rect
                  x="4"
                  y="6"
                  width="2"
                  height="2"
                  fill={effectiveMood === "chaos" ? "#38bdf8" : "#f59e0b"}
                />
                <rect
                  x="10"
                  y="6"
                  width="2"
                  height="2"
                  fill={effectiveMood === "chaos" ? "#38bdf8" : "#f59e0b"}
                />
              </>
            )}
            {/* Nose + Whiskers */}
            <rect x="7" y="9" width="2" height="1" fill="#fda4af" />
            <rect x="1" y="8" width="1" height="1" fill="#64748b" />
            <rect x="14" y="8" width="1" height="1" fill="#64748b" />
          </svg>

          {effectiveMood === "sleeping" && (
            <span className="absolute -top-1.5 -right-1 font-mono text-[9px] font-bold text-sky-300">
              z
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenPlayground}
          className="inline-flex h-10 items-center gap-1.5 border border-amber-400/40 bg-amber-400/15 px-3 font-mono text-xs font-medium text-amber-200 transition-colors hover:bg-amber-400/25"
        >
          <Gamepad2 className="h-3.5 w-3.5" />
          <span>Play</span>
        </button>

        {lofiPlaying && (
          <button
            type="button"
            onClick={onToggleLofi}
            className="inline-flex h-10 w-10 items-center justify-center border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 transition-colors hover:bg-emerald-500/25"
            title="Stop Lo-Fi Beat"
            aria-label="Stop background Lo-Fi beat"
          >
            <Music2 className="h-3.5 w-3.5 animate-pulse" />
          </button>
        )}

        {chaosActive ? (
          <button
            type="button"
            onClick={onResetChaos}
            className="inline-flex h-10 items-center gap-1 border border-emerald-400/50 bg-emerald-500/15 px-2.5 font-mono text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25"
            title="Restore normal mode"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onTriggerChaos}
            className="inline-flex h-10 items-center gap-1 border border-rose-500/45 bg-rose-500/15 px-2.5 font-mono text-[11px] font-semibold text-rose-200 transition-colors hover:bg-rose-500/25"
            title="Don't Press"
            aria-label="Don't Press chaos firework button"
          >
            <Flame className="h-3.5 w-3.5 text-rose-400" />
            <span className="hidden sm:inline">Don&apos;t Press</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setCollapsed(true)}
          className="inline-flex h-10 w-8 items-center justify-center text-slate-400 hover:text-white"
          title="Minimize companion"
          aria-label="Minimize companion dock"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
