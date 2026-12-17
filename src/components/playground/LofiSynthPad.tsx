"use client";

import { useEffect, useState } from "react";
import { Play, Shuffle, Square, Trash2, Volume2 } from "lucide-react";
import { soundEngine } from "@/lib/sound-engine";
import type { BeatGrid, TrackKey } from "@/lib/use-lofi-sequencer";

interface LofiSynthPadProps {
  grid: BeatGrid;
  playing: boolean;
  bpm: number;
  currentStep: number;
  setBpm: (bpm: number) => void;
  togglePlay: () => void;
  toggleStep: (track: TrackKey, idx: number) => void;
  randomizeGrid: () => void;
  clearGrid: () => void;
}

const TRACKS: Array<{ key: TrackKey; label: string; activeClass: string }> = [
  { key: "kick", label: "KICK", activeClass: "bg-amber-400 border-amber-300" },
  { key: "snare", label: "SNARE", activeClass: "bg-emerald-400 border-emerald-300" },
  { key: "hat", label: "HAT", activeClass: "bg-sky-400 border-sky-300" },
  { key: "bell", label: "CHIME", activeClass: "bg-amber-200 border-white" },
];

const SYNTH_KEYS = [
  { label: "C4", keyHint: "A", freq: 261.63 },
  { label: "D4", keyHint: "S", freq: 293.66 },
  { label: "E4", keyHint: "D", freq: 329.63 },
  { label: "G4", keyHint: "F", freq: 392.0 },
  { label: "A4", keyHint: "G", freq: 440.0 },
  { label: "C5", keyHint: "H", freq: 523.25 },
  { label: "D5", keyHint: "J", freq: 587.33 },
  { label: "E5", keyHint: "K", freq: 659.25 },
];

export function LofiSynthPad({
  grid,
  playing,
  bpm,
  currentStep,
  setBpm,
  togglePlay,
  toggleStep,
  randomizeGrid,
  clearGrid,
}: LofiSynthPadProps) {
  const [litKey, setLitKey] = useState<string | null>(null);

  function triggerNote(freq: number, label: string) {
    soundEngine.playTone(freq, 0.42, "triangle", 0.16);
    setLitKey(label);
    window.setTimeout(() => setLitKey((cur) => (cur === label ? null : cur)), 180);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey) return;
      const hit = SYNTH_KEYS.find(
        (k) => k.keyHint.toLowerCase() === e.key.toLowerCase()
      );
      if (!hit) return;
      soundEngine.playTone(hit.freq, 0.42, "triangle", 0.16);
      setLitKey(hit.label);
      window.setTimeout(
        () => setLitKey((cur) => (cur === hit.label ? null : cur)),
        180
      );
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className={`inline-flex min-h-[38px] items-center gap-2 border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
              playing
                ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
                : "border-amber-400/60 bg-amber-400/15 text-amber-200 hover:bg-amber-400/25"
            }`}
          >
            {playing ? (
              <>
                <Square className="h-3.5 w-3.5" />
                <span>Stop Loop</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Play Lo-Fi Beat</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={randomizeGrid}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/15 bg-[#07090d] px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-amber-400/50"
          >
            <Shuffle className="h-3.5 w-3.5 text-amber-400" />
            <span>Randomize</span>
          </button>

          <button
            type="button"
            onClick={clearGrid}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/12 bg-[#07090d] px-2.5 py-1.5 font-mono text-xs text-slate-400 hover:text-white"
            aria-label="Clear drum grid"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <label className="flex items-center gap-2 font-mono text-xs text-slate-300">
          <span>{bpm} BPM</span>
          <input
            type="range"
            min={70}
            max={130}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="w-24 accent-amber-400"
          />
        </label>
      </div>

      <div className="overflow-x-auto border border-white/10 bg-[#07090d] p-3">
        <div className="min-w-[420px] space-y-2">
          {TRACKS.map((track) => (
            <div key={track.key} className="grid grid-cols-[58px_1fr] items-center gap-2">
              <span className="font-mono text-[10px] font-semibold text-slate-400">
                {track.label}
              </span>
              <div className="grid grid-cols-[repeat(16,minmax(0,1fr))] gap-1">
                {grid[track.key].map((enabled, stepIdx) => {
                  const isCurrent = currentStep === stepIdx;
                  return (
                    <button
                      key={stepIdx}
                      type="button"
                      onClick={() => toggleStep(track.key, stepIdx)}
                      aria-label={`${track.label} step ${stepIdx + 1}`}
                      aria-pressed={enabled}
                      className={`h-7 border transition-colors ${
                        enabled
                          ? track.activeClass
                          : stepIdx % 4 === 0
                          ? "border-white/15 bg-white/[0.04]"
                          : "border-white/8 bg-transparent"
                      } ${isCurrent ? "ring-2 ring-white/80" : ""}`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5 text-amber-300">
            <Volume2 className="h-3.5 w-3.5" />
            <span>Playable Pentatonic Keys</span>
          </span>
          <span className="hidden sm:inline">Press keys A – K or tap pads</span>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {SYNTH_KEYS.map((key) => {
            const active = litKey === key.label;
            return (
              <button
                key={key.label}
                type="button"
                onPointerDown={() => triggerNote(key.freq, key.label)}
                className={`flex min-h-[54px] flex-col items-center justify-center border font-mono transition-colors select-none ${
                  active
                    ? "border-amber-300 bg-amber-400/25 text-white"
                    : "border-white/12 bg-[#07090d] text-slate-200 hover:border-amber-400/40"
                }`}
              >
                <span className="text-xs font-semibold">{key.label}</span>
                <span className="mt-0.5 text-[10px] text-slate-500">
                  {key.keyHint}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
