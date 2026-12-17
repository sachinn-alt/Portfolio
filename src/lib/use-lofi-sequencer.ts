"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { soundEngine } from "@/lib/sound-engine";

export type TrackKey = "kick" | "snare" | "hat" | "bell";

export type BeatGrid = Record<TrackKey, boolean[]>;

const PENTATONIC_FREQS = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

export const DEFAULT_GRID: BeatGrid = {
  kick:  [true, false, false, false, false, false, true, false, true, false, false, false, false, false, false, false],
  snare: [false, false, false, false, true, false, false, false, false, false, false, false, true, false, false, true],
  hat:   [true, false, true, false, true, false, true, false, true, false, true, false, true, true, true, false],
  bell:  [true, false, false, true, false, false, false, false, true, false, false, false, false, true, false, false],
};

const BELL_PATTERN = [0, 2, 4, 3, 5, 4, 2, 6, 1, 3, 4, 7, 5, 3, 2, 0];

export function useLofiSequencer() {
  const [grid, setGrid] = useState<BeatGrid>(DEFAULT_GRID);
  const [playing, setPlaying] = useState(false);
  const [bpm, setBpm] = useState(88);
  const [currentStep, setCurrentStep] = useState(-1);

  const gridRef = useRef(grid);
  useEffect(() => {
    gridRef.current = grid;
  }, [grid]);

  useEffect(() => {
    if (!playing) {
      return;
    }

    let step = 0;
    const intervalMs = Math.round((60 / bpm / 4) * 1000);

    const tick = () => {
      const g = gridRef.current;
      setCurrentStep(step);
      if (g.kick[step]) soundEngine.playKick();
      if (g.snare[step]) soundEngine.playSnare();
      if (g.hat[step]) soundEngine.playHat();
      if (g.bell[step]) {
        const noteFreq = PENTATONIC_FREQS[BELL_PATTERN[step % BELL_PATTERN.length]];
        soundEngine.playTone(noteFreq, 0.34, "triangle", 0.1);
      }
      step = (step + 1) % 16;
    };

    tick();
    const timer = window.setInterval(tick, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, bpm]);

  const togglePlay = useCallback(() => {
    setPlaying((prev) => {
      if (prev) setCurrentStep(-1);
      return !prev;
    });
  }, []);

  const stop = useCallback(() => {
    setPlaying(false);
    setCurrentStep(-1);
  }, []);

  const toggleStep = useCallback((track: TrackKey, idx: number) => {
    setGrid((prev) => ({
      ...prev,
      [track]: prev[track].map((val, i) => (i === idx ? !val : val)),
    }));
  }, []);

  const randomizeGrid = useCallback(() => {
    setGrid({
      kick: Array.from({ length: 16 }, (_, i) => i === 0 || i === 8 || Math.random() < 0.18),
      snare: Array.from({ length: 16 }, (_, i) => i === 4 || i === 12 || Math.random() < 0.12),
      hat: Array.from({ length: 16 }, (_, i) => i % 2 === 0 || Math.random() < 0.25),
      bell: Array.from({ length: 16 }, () => Math.random() < 0.24),
    });
  }, []);

  const clearGrid = useCallback(() => {
    const empty = Array.from({ length: 16 }, () => false);
    setGrid({ kick: [...empty], snare: [...empty], hat: [...empty], bell: [...empty] });
  }, []);

  return {
    grid,
    playing,
    bpm,
    currentStep,
    setBpm,
    togglePlay,
    stop,
    toggleStep,
    randomizeGrid,
    clearGrid,
  };
}
