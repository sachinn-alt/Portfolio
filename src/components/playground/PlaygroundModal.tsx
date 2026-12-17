"use client";

import { useEffect, useState } from "react";
import {
  Gamepad2,
  Music,
  Orbit,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { ArcadeGame } from "@/components/playground/ArcadeGame";
import {
  GravityCanvas,
  type GravityMode,
} from "@/components/playground/GravityCanvas";
import { LofiSynthPad } from "@/components/playground/LofiSynthPad";
import { soundEngine } from "@/lib/sound-engine";
import type { BeatGrid, TrackKey } from "@/lib/use-lofi-sequencer";

export type PlaygroundTab = "arcade" | "synth" | "gravity";

interface PlaygroundModalProps {
  open: boolean;
  onClose: () => void;
  lofi: {
    grid: BeatGrid;
    playing: boolean;
    bpm: number;
    currentStep: number;
    setBpm: (bpm: number) => void;
    togglePlay: () => void;
    toggleStep: (track: TrackKey, idx: number) => void;
    randomizeGrid: () => void;
    clearGrid: () => void;
  };
  ambientGravity: boolean;
  setAmbientGravity: (val: boolean) => void;
  gravityMode: GravityMode;
  setGravityMode: (mode: GravityMode) => void;
}

export function PlaygroundModal({
  open,
  onClose,
  lofi,
  ambientGravity,
  setAmbientGravity,
  gravityMode,
  setGravityMode,
}: PlaygroundModalProps) {
  const [tab, setTab] = useState<PlaygroundTab>("arcade");
  const [muted, setMuted] = useState(false);
  const [localBurst, setLocalBurst] = useState(0);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function toggleMute() {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.muted = next;
      return next;
    });
  }

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-3 py-4 backdrop-blur-sm sm:px-4 sm:py-6"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Playground Studio"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden border border-white/15 bg-[#0c1017] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#07090d] px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-amber-300">
            <Gamepad2 className="h-4 w-4 shrink-0" />
            <span>OFF-CLOCK PLAYGROUND</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              className="inline-flex h-9 w-9 items-center justify-center border border-white/12 bg-[#0c1017] text-slate-300 hover:border-amber-400/50 hover:text-amber-300 sm:h-8 sm:w-8"
              aria-label={muted ? "Unmute sound" : "Mute sound"}
              title={muted ? "Unmute Web Audio" : "Mute Web Audio"}
            >
              {muted ? (
                <VolumeX className="h-4 w-4 text-rose-400" />
              ) : (
                <Volume2 className="h-4 w-4 text-emerald-400" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center border border-white/12 bg-[#0c1017] text-slate-300 hover:text-white sm:h-8 sm:w-8"
              aria-label="Close playground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-white/10 bg-[#07090d]/70 px-4 py-2.5">
          {[
            { id: "arcade" as const, label: "Retro Arcade", icon: Gamepad2 },
            { id: "synth" as const, label: "Lo-Fi Synth", icon: Music },
            { id: "gravity" as const, label: "Gravity Lab", icon: Orbit },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex min-h-[38px] shrink-0 items-center gap-2 border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-amber-400/60 bg-amber-400/15 font-semibold text-amber-200"
                    : "border-white/10 bg-[#0c1017] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {tab === "arcade" && <ArcadeGame />}

          {tab === "synth" && (
            <LofiSynthPad
              grid={lofi.grid}
              playing={lofi.playing}
              bpm={lofi.bpm}
              currentStep={lofi.currentStep}
              setBpm={lofi.setBpm}
              togglePlay={lofi.togglePlay}
              toggleStep={lofi.toggleStep}
              randomizeGrid={lofi.randomizeGrid}
              clearGrid={lofi.clearGrid}
            />
          )}

          {tab === "gravity" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "constellation", label: "Constellation" },
                      { id: "orbit", label: "Orbit Wells" },
                      { id: "fireworks", label: "Fireworks Paint" },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setGravityMode(m.id)}
                      className={`min-h-[36px] border px-3 font-mono text-xs transition-colors ${
                        gravityMode === m.id
                          ? "border-amber-400/60 bg-amber-400/15 text-amber-200"
                          : "border-white/10 bg-[#07090d] text-slate-300"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setLocalBurst((b) => b + 1);
                      soundEngine.playFireworkPop();
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 border border-amber-400/50 bg-amber-400/15 px-3 font-mono text-xs text-amber-200 hover:bg-amber-400/25"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Burst!</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAmbientGravity(!ambientGravity)}
                    aria-pressed={ambientGravity}
                    className={`inline-flex min-h-[36px] items-center gap-2 border px-3 font-mono text-xs transition-colors ${
                      ambientGravity
                        ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                        : "border-white/12 bg-[#07090d] text-slate-300"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        ambientGravity ? "bg-emerald-400" : "bg-slate-500"
                      }`}
                    />
                    <span>Background Layer</span>
                  </button>
                </div>
              </div>

              <div className="relative h-72 w-full overflow-hidden border border-white/15 bg-[#07090d] sm:h-80">
                <GravityCanvas
                  active
                  interactive
                  mode={gravityMode}
                  burstSignal={localBurst}
                  className="h-full w-full"
                />
                <div className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[11px] text-slate-400">
                  Tap, click, or drag inside the lab to pull stars &amp; launch sparks
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
