"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Sparkles, RotateCcw } from "lucide-react";
import { CommandPalette } from "@/components/CommandPalette";
import { Navbar } from "@/components/Navbar";
import {
  GravityCanvas,
  type GravityMode,
} from "@/components/playground/GravityCanvas";
import { PixelCompanion } from "@/components/playground/PixelCompanion";
import { PlaygroundModal } from "@/components/playground/PlaygroundModal";
import { soundEngine } from "@/lib/sound-engine";
import { useLofiSequencer } from "@/lib/use-lofi-sequencer";

const KONAMI = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];

export function PortfolioShell({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [playgroundOpen, setPlaygroundOpen] = useState(false);
  const [chaosActive, setChaosActive] = useState(false);
  const [chaosBurst, setChaosBurst] = useState(0);
  const [ambientGravity, setAmbientGravity] = useState(false);
  const [gravityMode, setGravityMode] = useState<GravityMode>("constellation");

  const konamiIdxRef = useRef(0);
  const lofi = useLofiSequencer();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName ?? "";
      const inInput = ["INPUT", "TEXTAREA", "SELECT"].includes(tag);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPlaygroundOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (inInput) return;

      if (e.key === "/") {
        e.preventDefault();
        setPlaygroundOpen(false);
        setPaletteOpen(true);
        return;
      }

      if (e.key.toLowerCase() === "g" && !e.metaKey && !e.ctrlKey && !paletteOpen) {
        e.preventDefault();
        setPlaygroundOpen((prev) => !prev);
        return;
      }

      const key = e.key.toLowerCase();
      if (key === KONAMI[konamiIdxRef.current]) {
        konamiIdxRef.current += 1;
        if (konamiIdxRef.current === KONAMI.length) {
          konamiIdxRef.current = 0;
          setChaosActive(true);
          setChaosBurst((b) => b + 1);
          soundEngine.playFireworkPop();
          setPlaygroundOpen(true);
        }
      } else {
        konamiIdxRef.current = key === KONAMI[0] ? 1 : 0;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen]);

  function triggerChaos() {
    setChaosActive(true);
    setChaosBurst((b) => b + 1);
    soundEngine.playFireworkPop();
  }

  function resetChaos() {
    setChaosActive(false);
  }

  const canvasActive = chaosActive || ambientGravity;
  const activeCanvasMode: GravityMode = chaosActive ? "fireworks" : gravityMode;

  return (
    <div
      className={`relative min-h-screen flex flex-col bg-[#07090d] text-[#f4f5f7] ${
        chaosActive ? "zero-g-mode" : ""
      }`}
    >
      <GravityCanvas
        active={canvasActive}
        mode={activeCanvasMode}
        burstSignal={chaosBurst}
        className="no-print fixed inset-0 z-30 h-full w-full"
      />

      {chaosActive && (
        <div className="no-print fixed top-18 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 border border-rose-400/50 bg-[#0c1017]/95 px-3 py-1.5 font-mono text-[11px] text-rose-200 shadow-xl backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          <span className="whitespace-nowrap">Zero-G Fireworks Active</span>
          <button
            type="button"
            onClick={() => {
              setChaosBurst((b) => b + 1);
              soundEngine.playFireworkPop();
            }}
            className="border border-amber-400/40 bg-amber-400/15 px-2 py-0.5 text-amber-200 hover:bg-amber-400/25"
          >
            Boom
          </button>
          <button
            type="button"
            onClick={resetChaos}
            className="inline-flex items-center gap-1 border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 text-emerald-200 hover:bg-emerald-500/25"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      )}

      <Navbar
        onOpenCommandPalette={() => setPaletteOpen(true)}
        onOpenPlayground={() => setPlaygroundOpen(true)}
      />
      <main className="relative z-10 flex-1">{children}</main>

      <PixelCompanion
        onOpenPlayground={() => setPlaygroundOpen(true)}
        chaosActive={chaosActive}
        onTriggerChaos={triggerChaos}
        onResetChaos={resetChaos}
        lofiPlaying={lofi.playing}
        onToggleLofi={lofi.togglePlay}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenPlayground={() => setPlaygroundOpen(true)}
      />

      <PlaygroundModal
        open={playgroundOpen}
        onClose={() => setPlaygroundOpen(false)}
        lofi={lofi}
        ambientGravity={ambientGravity}
        setAmbientGravity={setAmbientGravity}
        gravityMode={gravityMode}
        setGravityMode={setGravityMode}
      />
    </div>
  );
}
