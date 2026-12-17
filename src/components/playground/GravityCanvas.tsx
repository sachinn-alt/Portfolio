"use client";

import { useEffect, useRef } from "react";

export type GravityMode = "constellation" | "orbit" | "fireworks";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  isBurst?: boolean;
}

const PALETTE = ["#f59e0b", "#10b981", "#38bdf8", "#fde68a", "#f4f5f7"];

export function GravityCanvas({
  active,
  mode = "constellation",
  interactive = false,
  burstSignal = 0,
  className = "",
}: {
  active: boolean;
  mode?: GravityMode;
  interactive?: boolean;
  burstSignal?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    if (!active || burstSignal === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cx = canvas.width * (0.25 + Math.random() * 0.5);
    const cy = canvas.height * (0.2 + Math.random() * 0.45);
    for (let i = 0; i < 42; i++) {
      const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.2;
      const speed = 1.6 + Math.random() * 4.8;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.8 + Math.random() * 2.4,
        color: PALETTE[i % PALETTE.length],
        alpha: 1,
        decay: 0.012 + Math.random() * 0.008,
        isBurst: true,
      });
    }
  }, [burstSignal, active]);

  useEffect(() => {
    if (!active) {
      particlesRef.current = [];
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    function resize() {
      if (!canvas) return;
      const parent = canvas.parentElement;
      canvas.width = parent ? parent.clientWidth : window.innerWidth;
      canvas.height = parent ? parent.clientHeight : window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    const seedCount = Math.min(48, Math.max(24, Math.floor(canvas.width / 28)));
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < seedCount; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7,
          radius: 1.4 + Math.random() * 1.8,
          color: PALETTE[i % PALETTE.length],
          alpha: 0.75,
          decay: 0,
        });
      }
    }

    function spawnAt(x: number, y: number, count: number, burst = false) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 1.5 + Math.random() * 4.2 : 0.4 + Math.random() * 1.4;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: burst ? 2 + Math.random() * 2.2 : 1.8 + Math.random() * 1.5,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          alpha: 1,
          decay: burst ? 0.015 : 0,
          isBurst: burst,
        });
      }
      if (particlesRef.current.length > 180) {
        particlesRef.current.splice(0, particlesRef.current.length - 180);
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
      if (interactive && e.buttons > 0 && mode === "fireworks") {
        spawnAt(pointerRef.current.x, pointerRef.current.y, 4, true);
      }
    }

    function onPointerDown(e: PointerEvent) {
      if (!canvas || !interactive) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerRef.current = { x, y, active: true };
      spawnAt(x, y, mode === "fireworks" ? 22 : 6, mode === "fireworks");
    }

    function onPointerLeave() {
      pointerRef.current.active = false;
    }

    const eventTarget: HTMLElement | Window = interactive ? canvas : window;
    eventTarget.addEventListener("pointermove", onPointerMove as EventListener);
    if (interactive) {
      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointerleave", onPointerLeave);
    }

    let rafId = 0;

    function tick() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const list = particlesRef.current;
      const pointer = pointerRef.current;

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 6 && dist < 240) {
            const pull = mode === "orbit" ? 0.12 : 0.045;
            p.vx += (dx / dist) * pull;
            p.vy += (dy / dist) * pull;
            if (mode === "orbit") {
              // Tangential swirl creates satisfying orbital motion around cursor/finger
              p.vx += (-dy / dist) * 0.08;
              p.vy += (dx / dist) * 0.08;
            }
          }
        }

        if (p.isBurst) {
          p.vy += 0.04;
          p.vx *= 0.985;
          p.vy *= 0.985;
          p.alpha -= p.decay;
        } else {
          p.vx *= 0.992;
          p.vy *= 0.992;
          if (Math.hypot(p.vx, p.vy) < 0.25) {
            p.vx += (Math.random() - 0.5) * 0.06;
            p.vy += (Math.random() - 0.5) * 0.06;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        if (!p.isBurst) {
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;
        }

        if (p.alpha <= 0.02) {
          list.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw crisp constellation lines between nearby ambient nodes
      ctx.lineWidth = 0.7;
      for (let i = 0; i < list.length; i++) {
        const a = list[i];
        if (a.isBurst) continue;
        for (let j = i + 1; j < list.length; j++) {
          const b = list[j];
          if (b.isBurst) continue;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 110) {
            ctx.globalAlpha = (1 - dist / 110) * 0.25;
            ctx.strokeStyle = "#f59e0b";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      eventTarget.removeEventListener(
        "pointermove",
        onPointerMove as EventListener
      );
      if (interactive) {
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointerleave", onPointerLeave);
      }
    };
  }, [active, mode, interactive]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`${
        interactive ? "pointer-events-auto cursor-crosshair touch-none" : "pointer-events-none"
      } ${className}`}
      aria-hidden={!interactive}
    />
  );
}
