"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Pause,
  Play,
  RotateCcw,
  Trophy,
} from "lucide-react";
import { soundEngine } from "@/lib/sound-engine";

type GameMode = "snake" | "2048";
type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

interface Point {
  x: number;
  y: number;
}

const SNAKE_GRID = 15;
const INITIAL_SNAKE: Point[] = [
  { x: 7, y: 7 },
  { x: 6, y: 7 },
  { x: 5, y: 7 },
];

function randomFood(snake: Point[]): Point {
  const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
  const free: Point[] = [];
  for (let y = 0; y < SNAKE_GRID; y++) {
    for (let x = 0; x < SNAKE_GRID; x++) {
      if (!occupied.has(`${x},${y}`)) free.push({ x, y });
    }
  }
  if (free.length === 0) return { x: 0, y: 0 };
  return free[Math.floor(Math.random() * free.length)];
}

function emptyBoard2048(): number[][] {
  return Array.from({ length: 4 }, () => [0, 0, 0, 0]);
}

function spawnTile2048(board: number[][]): number[][] {
  const empty: Array<[number, number]> = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) empty.push([r, c]);
    }
  }
  if (empty.length === 0) return board;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  const copy = board.map((row) => [...row]);
  copy[r][c] = Math.random() < 0.9 ? 2 : 4;
  return copy;
}

function createInitial2048(): number[][] {
  return spawnTile2048(spawnTile2048(emptyBoard2048()));
}

function slideRowLeft(row: number[]): { next: number[]; gained: number; moved: boolean } {
  const nonZero = row.filter((v) => v !== 0);
  const merged: number[] = [];
  let gained = 0;

  for (let i = 0; i < nonZero.length; i++) {
    if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
      const sum = nonZero[i] * 2;
      merged.push(sum);
      gained += sum;
      i++;
    } else {
      merged.push(nonZero[i]);
    }
  }
  while (merged.length < 4) merged.push(0);
  const moved = row.some((v, idx) => v !== merged[idx]);
  return { next: merged, gained, moved };
}

function rotateCW(board: number[][]): number[][] {
  const out = emptyBoard2048();
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      out[c][3 - r] = board[r][c];
    }
  }
  return out;
}

function moveBoard2048(
  board: number[][],
  dir: Direction
): { next: number[][]; gained: number; moved: boolean } {
  const rotations = dir === "LEFT" ? 0 : dir === "DOWN" ? 1 : dir === "RIGHT" ? 2 : 3;
  let working = board.map((r) => [...r]);
  for (let i = 0; i < rotations; i++) working = rotateCW(working);

  let totalGained = 0;
  let anyMoved = false;
  const slid = working.map((row) => {
    const res = slideRowLeft(row);
    totalGained += res.gained;
    if (res.moved) anyMoved = true;
    return res.next;
  });

  working = slid;
  for (let i = 0; i < (4 - rotations) % 4; i++) working = rotateCW(working);
  return { next: working, gained: totalGained, moved: anyMoved };
}

function hasMoves2048(board: number[][]): boolean {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) return true;
      if (r < 3 && board[r][c] === board[r + 1][c]) return true;
      if (c < 3 && board[r][c] === board[r][c + 1]) return true;
    }
  }
  return false;
}

const TILE_STYLES: Record<number, string> = {
  0: "bg-[#07090d] text-transparent border-white/5",
  2: "bg-[#111620] text-slate-100 border-white/15",
  4: "bg-[#172030] text-amber-100 border-amber-400/20",
  8: "bg-amber-500/20 text-amber-200 border-amber-400/40",
  16: "bg-amber-500/35 text-amber-100 border-amber-400/60",
  32: "bg-emerald-500/25 text-emerald-200 border-emerald-400/50",
  64: "bg-emerald-500/40 text-white border-emerald-400/70",
  128: "bg-sky-500/30 text-sky-100 border-sky-400/60",
  256: "bg-sky-500/45 text-white border-sky-300/80",
};

export function ArcadeGame() {
  const [game, setGame] = useState<GameMode>("snake");

  // Snake state
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 11, y: 7 });
  const [snakeRunning, setSnakeRunning] = useState(false);
  const [snakeOver, setSnakeOver] = useState(false);
  const [snakeScore, setSnakeScore] = useState(0);
  const [snakeBest, setSnakeBest] = useState(0);
  const dirRef = useRef<Direction>("RIGHT");
  const nextDirRef = useRef<Direction>("RIGHT");

  // 2048 state
  const [board, setBoard] = useState<number[][]>(() => createInitial2048());
  const [score2048, setScore2048] = useState(0);
  const [best2048, setBest2048] = useState(0);
  const [over2048, setOver2048] = useState(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        const sb = Number(window.localStorage.getItem("iamsachin_snake_best") ?? "0");
        const gb = Number(window.localStorage.getItem("iamsachin_2048_best") ?? "0");
        if (!Number.isNaN(sb) && sb > 0) setSnakeBest(sb);
        if (!Number.isNaN(gb) && gb > 0) setBest2048(gb);
      } catch {
        // Storage unavailable
      }
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  const resetSnake = useCallback((autoStart = true) => {
    setSnake(INITIAL_SNAKE);
    setFood(randomFood(INITIAL_SNAKE));
    dirRef.current = "RIGHT";
    nextDirRef.current = "RIGHT";
    setSnakeScore(0);
    setSnakeOver(false);
    setSnakeRunning(autoStart);
  }, []);

  const reset2048 = useCallback(() => {
    setBoard(createInitial2048());
    setScore2048(0);
    setOver2048(false);
  }, []);

  const apply2048Move = useCallback(
    (dir: Direction) => {
      setBoard((prev) => {
        const { next, gained, moved } = moveBoard2048(prev, dir);
        if (!moved) return prev;

        const spawned = spawnTile2048(next);
        if (gained > 0) {
          soundEngine.playScore();
        } else {
          soundEngine.playTone(320, 0.05, "sine", 0.04);
        }

        setScore2048((s) => {
          const updated = s + gained;
          setBest2048((b) => {
            const best = Math.max(b, updated);
            try {
              window.localStorage.setItem("iamsachin_2048_best", String(best));
            } catch {
              // Ignore storage error
            }
            return best;
          });
          return updated;
        });

        if (!hasMoves2048(spawned)) {
          setOver2048(true);
          soundEngine.playGameOver();
        }
        return spawned;
      });
    },
    []
  );

  const steerSnake = useCallback(
    (dir: Direction) => {
      const opp: Record<Direction, Direction> = {
        UP: "DOWN",
        DOWN: "UP",
        LEFT: "RIGHT",
        RIGHT: "LEFT",
      };
      if (opp[dir] !== dirRef.current) {
        nextDirRef.current = dir;
      }
      if (!snakeRunning && !snakeOver) {
        setSnakeRunning(true);
      }
    },
    [snakeRunning, snakeOver]
  );

  const handleDirection = useCallback(
    (dir: Direction) => {
      if (game === "snake") {
        steerSnake(dir);
      } else {
        apply2048Move(dir);
      }
    },
    [game, steerSnake, apply2048Move]
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const map: Record<string, Direction> = {
        ArrowUp: "UP",
        w: "UP",
        W: "UP",
        ArrowDown: "DOWN",
        s: "DOWN",
        S: "DOWN",
        ArrowLeft: "LEFT",
        a: "LEFT",
        A: "LEFT",
        ArrowRight: "RIGHT",
        d: "RIGHT",
        D: "RIGHT",
      };
      const dir = map[e.key];
      if (!dir) return;
      e.preventDefault();
      handleDirection(dir);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleDirection]);

  useEffect(() => {
    if (game !== "snake" || !snakeRunning || snakeOver) return;

    const speed = Math.max(80, 155 - Math.floor(snakeScore / 3) * 6);
    const timer = window.setInterval(() => {
      setSnake((prev) => {
        const dir = nextDirRef.current;
        dirRef.current = dir;
        const head = prev[0];
        const nextHead: Point = {
          x: head.x + (dir === "RIGHT" ? 1 : dir === "LEFT" ? -1 : 0),
          y: head.y + (dir === "DOWN" ? 1 : dir === "UP" ? -1 : 0),
        };

        const hitWall =
          nextHead.x < 0 ||
          nextHead.x >= SNAKE_GRID ||
          nextHead.y < 0 ||
          nextHead.y >= SNAKE_GRID;

        const eating = nextHead.x === food.x && nextHead.y === food.y;
        const bodyToCheck = eating ? prev : prev.slice(0, -1);
        const hitSelf = bodyToCheck.some(
          (seg) => seg.x === nextHead.x && seg.y === nextHead.y
        );

        if (hitWall || hitSelf) {
          setSnakeOver(true);
          setSnakeRunning(false);
          soundEngine.playGameOver();
          return prev;
        }

        const grown = [nextHead, ...prev];
        if (!eating) grown.pop();
        else {
          soundEngine.playScore();
          setFood(randomFood(grown));
          setSnakeScore((sc) => {
            const updated = sc + 1;
            setSnakeBest((b) => {
              const best = Math.max(b, updated);
              try {
                window.localStorage.setItem("iamsachin_snake_best", String(best));
              } catch {
                // Ignore storage error
              }
              return best;
            });
            return updated;
          });
        }
        return grown;
      });
    }, speed);

    return () => window.clearInterval(timer);
  }, [game, snakeRunning, snakeOver, food, snakeScore]);

  function onTouchStart(e: React.TouchEvent) {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  }

  function onTouchEnd(e: React.TouchEvent) {
    const start = touchStartRef.current;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    touchStartRef.current = null;

    if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      handleDirection(dx > 0 ? "RIGHT" : "LEFT");
    } else {
      handleDirection(dy > 0 ? "DOWN" : "UP");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex border border-white/12 bg-[#07090d]">
          <button
            type="button"
            onClick={() => setGame("snake")}
            className={`min-h-[36px] px-3 font-mono text-xs transition-colors ${
              game === "snake"
                ? "bg-amber-400/15 font-semibold text-amber-300"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Cyber Snake
          </button>
          <button
            type="button"
            onClick={() => setGame("2048")}
            className={`min-h-[36px] border-l border-white/12 px-3 font-mono text-xs transition-colors ${
              game === "2048"
                ? "bg-amber-400/15 font-semibold text-amber-300"
                : "text-slate-400 hover:text-white"
            }`}
          >
            2048 Grid
          </button>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-slate-300">
            Score:{" "}
            <strong className="text-amber-300">
              {game === "snake" ? snakeScore : score2048}
            </strong>
          </span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <Trophy className="h-3.5 w-3.5 text-amber-400" />
            <span>{game === "snake" ? snakeBest : best2048}</span>
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          {game === "snake" ? (
            <div
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              className="relative mx-auto aspect-square w-full max-w-[300px] touch-none select-none border border-white/15 bg-[#07090d] p-1.5"
            >
              <div
                className="grid h-full w-full gap-[2px]"
                style={{ gridTemplateColumns: `repeat(${SNAKE_GRID}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: SNAKE_GRID * SNAKE_GRID }, (_, idx) => {
                  const x = idx % SNAKE_GRID;
                  const y = Math.floor(idx / SNAKE_GRID);
                  const isHead = snake[0]?.x === x && snake[0]?.y === y;
                  const isBody = !isHead && snake.some((s) => s.x === x && s.y === y);
                  const isFood = food.x === x && food.y === y;

                  return (
                    <div
                      key={`${x}-${y}`}
                      className={
                        isHead
                          ? "bg-amber-400"
                          : isBody
                          ? "bg-amber-400/55"
                          : isFood
                          ? "animate-pulse bg-emerald-400"
                          : "bg-white/[0.025]"
                      }
                    />
                  );
                })}
              </div>

              {(!snakeRunning || snakeOver) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 p-4 text-center backdrop-blur-[2px]">
                  <p className="font-mono text-xs uppercase tracking-widest text-amber-300">
                    {snakeOver ? "Collision Detected" : "Cyber Snake Ready"}
                  </p>
                  {snakeOver && (
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      Score: {snakeScore}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      snakeOver ? resetSnake(true) : setSnakeRunning(true)
                    }
                    className="mt-4 inline-flex min-h-[40px] items-center gap-2 border border-amber-400/60 bg-amber-400/20 px-4 py-2 font-mono text-xs font-semibold text-amber-200 hover:bg-amber-400/30"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>{snakeOver ? "Play Again" : "Start Game"}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              className="relative mx-auto aspect-square w-full max-w-[300px] touch-none select-none border border-white/15 bg-[#07090d] p-2"
            >
              <div className="grid h-full w-full grid-cols-4 grid-rows-4 gap-2">
                {board.flatMap((row, r) =>
                  row.map((val, c) => (
                    <div
                      key={`${r}-${c}`}
                      className={`flex items-center justify-center border font-mono text-sm font-bold transition-colors sm:text-base ${
                        TILE_STYLES[val] ?? "bg-amber-400 text-black border-amber-200"
                      }`}
                    >
                      {val > 0 ? val : ""}
                    </div>
                  ))
                )}
              </div>

              {over2048 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 p-4 text-center backdrop-blur-[2px]">
                  <p className="font-mono text-xs uppercase text-amber-300">
                    No Moves Left
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white">
                    Final Score: {score2048}
                  </p>
                  <button
                    type="button"
                    onClick={reset2048}
                    className="mt-4 inline-flex min-h-[40px] items-center gap-2 border border-amber-400/60 bg-amber-400/20 px-4 py-2 font-mono text-xs font-semibold text-amber-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>New Board</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 md:col-span-5">
          <div className="grid w-36 grid-cols-3 gap-1.5">
            <div />
            <button
              type="button"
              onClick={() => handleDirection("UP")}
              aria-label="Move Up"
              className="flex h-11 items-center justify-center border border-white/15 bg-[#07090d] text-slate-200 active:bg-amber-400/20"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <div />
            <button
              type="button"
              onClick={() => handleDirection("LEFT")}
              aria-label="Move Left"
              className="flex h-11 items-center justify-center border border-white/15 bg-[#07090d] text-slate-200 active:bg-amber-400/20"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleDirection("DOWN")}
              aria-label="Move Down"
              className="flex h-11 items-center justify-center border border-white/15 bg-[#07090d] text-slate-200 active:bg-amber-400/20"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleDirection("RIGHT")}
              aria-label="Move Right"
              className="flex h-11 items-center justify-center border border-white/15 bg-[#07090d] text-slate-200 active:bg-amber-400/20"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {game === "snake" && !snakeOver && (
              <button
                type="button"
                onClick={() => setSnakeRunning((r) => !r)}
                className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/15 bg-[#07090d] px-3 font-mono text-xs text-slate-200 hover:border-amber-400/50"
              >
                {snakeRunning ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-amber-400" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Resume</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => (game === "snake" ? resetSnake(true) : reset2048())}
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/15 bg-[#07090d] px-3 font-mono text-xs text-slate-300 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <p className="text-center font-mono text-[11px] text-slate-400">
            Swipe board on phone, tap D-pad, or use Arrow keys / WASD.
          </p>
        </div>
      </div>
    </div>
  );
}
