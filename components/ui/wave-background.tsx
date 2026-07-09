"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { createNoise2D } from "simplex-noise";

import { cn } from "@/lib/utils";

interface Point {
  x: number;
  y: number;
  wave: { x: number; y: number };
  cursor: { x: number; y: number; vx: number; vy: number };
}

interface WavesProps {
  className?: string;
  strokeColor?: string;
  backgroundColor?: string;
  pointerSize?: number;
  /** `spectrum` = golden-hour gradient across each vertical line. */
  colorMode?: "single" | "spectrum";
}

const X_GAP = 10;
const Y_GAP = 10;
const MAX_DPR = 2;
const CURSOR_IDLE_THRESHOLD = 0.35;

/** Golden hour palette — dusk orange → amber → honey gold → sunset coral. */
const GOLDEN_HOUR_STOPS = [
  { h: 14, s: 90, l: 40, a: 0.9 },
  { h: 22, s: 94, l: 48, a: 0.88 },
  { h: 30, s: 96, l: 54, a: 0.86 },
  { h: 40, s: 98, l: 58, a: 0.84 },
  { h: 48, s: 100, l: 64, a: 0.82 },
  { h: 44, s: 98, l: 60, a: 0.83 },
  { h: 36, s: 96, l: 56, a: 0.85 },
  { h: 26, s: 93, l: 52, a: 0.87 },
  { h: 18, s: 90, l: 46, a: 0.89 },
] as const;

function lerpChannel(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function colorForLineIndex(index: number, total: number): string {
  if (total <= 1) {
    return "hsla(48, 100%, 62%, 0.82)";
  }

  const t = index / (total - 1);
  const scaled = t * (GOLDEN_HOUR_STOPS.length - 1);
  const stopIndex = Math.min(
    Math.floor(scaled),
    GOLDEN_HOUR_STOPS.length - 2,
  );
  const frac = scaled - stopIndex;
  const from = GOLDEN_HOUR_STOPS[stopIndex];
  const to = GOLDEN_HOUR_STOPS[stopIndex + 1];

  const h = lerpChannel(from.h, to.h, frac);
  const s = lerpChannel(from.s, to.s, frac);
  const l = lerpChannel(from.l, to.l, frac);
  const a = lerpChannel(from.a, to.a, frac);

  return `hsla(${h}, ${s}%, ${l}%, ${a})`;
}

export function Waves({
  className = "",
  strokeColor = "#f5e642",
  backgroundColor = "transparent",
  pointerSize = 0,
  colorMode = "single",
}: WavesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({
    x: -10,
    y: 0,
    lx: 0,
    ly: 0,
    sx: 0,
    sy: 0,
    v: 0,
    vs: 0,
    a: 0,
    set: false,
  });
  const linesRef = useRef<Point[][]>([]);
  const lineColorsRef = useRef<string[]>([]);
  const noiseRef = useRef<((x: number, y: number) => number) | null>(null);
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef({ width: 0, height: 0 });
  const strokeColorRef = useRef(strokeColor);
  const colorModeRef = useRef(colorMode);
  const pausedRef = useRef(false);

  strokeColorRef.current = strokeColor;
  colorModeRef.current = colorMode;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    noiseRef.current = createNoise2D();

    const setSize = () => {
      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      sizeRef.current = { width, height };

      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const buildLines = () => {
      const { width, height } = sizeRef.current;
      if (!width || !height) return;

      linesRef.current = [];
      lineColorsRef.current = [];

      const oWidth = width + 200;
      const oHeight = height + 30;
      const totalLines = Math.ceil(oWidth / X_GAP);
      const totalPoints = Math.ceil(oHeight / Y_GAP);
      const xStart = (width - X_GAP * totalLines) / 2;
      const yStart = (height - Y_GAP * totalPoints) / 2;

      for (let i = 0; i < totalLines; i++) {
        lineColorsRef.current.push(colorForLineIndex(i, totalLines));
        const points: Point[] = [];
        for (let j = 0; j < totalPoints; j++) {
          points.push({
            x: xStart + X_GAP * i,
            y: yStart + Y_GAP * j,
            wave: { x: 0, y: 0 },
            cursor: { x: 0, y: 0, vx: 0, vy: 0 },
          });
        }
        linesRef.current.push(points);
      }
    };

    const moved = (point: Point, withCursorForce = true) => ({
      x:
        point.x +
        point.wave.x +
        (withCursorForce ? point.cursor.x : 0),
      y:
        point.y +
        point.wave.y +
        (withCursorForce ? point.cursor.y : 0),
    });

    const movePoints = (time: number) => {
      const lines = linesRef.current;
      const mouse = mouseRef.current;
      const noise = noiseRef.current;
      if (!noise) return;

      const applyCursor = mouse.vs > CURSOR_IDLE_THRESHOLD;
      const maxInfluence = Math.max(175, mouse.vs);
      const maxInfluenceSq = maxInfluence * maxInfluence;
      const cosA = applyCursor ? Math.cos(mouse.a) : 0;
      const sinA = applyCursor ? Math.sin(mouse.a) : 0;
      const cursorForceScale = applyCursor ? mouse.vs * 0.00035 : 0;

      for (let li = 0; li < lines.length; li++) {
        const points = lines[li];
        for (let pi = 0; pi < points.length; pi++) {
          const p = points[pi];

          const move =
            noise(
              (p.x + time * 0.008) * 0.003,
              (p.y + time * 0.003) * 0.002,
            ) * 8;
          p.wave.x = Math.cos(move) * 12;
          p.wave.y = Math.sin(move) * 6;

          if (applyCursor) {
            const dx = p.x - mouse.sx;
            const dy = p.y - mouse.sy;
            const dSq = dx * dx + dy * dy;

            if (dSq < maxInfluenceSq) {
              const d = Math.sqrt(dSq);
              const s = 1 - d / maxInfluence;
              const f = Math.cos(d * 0.001) * s;
              const impulse = f * maxInfluence * cursorForceScale;

              p.cursor.vx += cosA * impulse;
              p.cursor.vy += sinA * impulse;
            }
          }

          p.cursor.vx += -p.cursor.x * 0.01;
          p.cursor.vy += -p.cursor.y * 0.01;
          p.cursor.vx *= 0.95;
          p.cursor.vy *= 0.95;
          p.cursor.x += p.cursor.vx;
          p.cursor.y += p.cursor.vy;

          if (p.cursor.x > 50) p.cursor.x = 50;
          else if (p.cursor.x < -50) p.cursor.x = -50;
          if (p.cursor.y > 50) p.cursor.y = 50;
          else if (p.cursor.y < -50) p.cursor.y = -50;
        }
      }
    };

    const drawLines = () => {
      const { width, height } = sizeRef.current;
      if (!width || !height) return;

      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      ctx.lineJoin = "round";

      const lines = linesRef.current;
      const lineColors = lineColorsRef.current;
      const isSpectrum = colorModeRef.current === "spectrum";

      if (!isSpectrum) {
        ctx.strokeStyle = strokeColorRef.current;
        ctx.beginPath();

        for (let li = 0; li < lines.length; li++) {
          const points = lines[li];
          if (points.length < 2) continue;

          const first = moved(points[0], false);
          ctx.moveTo(first.x, first.y);

          for (let pi = 1; pi < points.length; pi++) {
            const current = moved(points[pi]);
            ctx.lineTo(current.x, current.y);
          }
        }

        ctx.stroke();
        return;
      }

      for (let li = 0; li < lines.length; li++) {
        const points = lines[li];
        if (points.length < 2) continue;

        ctx.strokeStyle = lineColors[li] ?? strokeColorRef.current;
        ctx.beginPath();

        const first = moved(points[0], false);
        ctx.moveTo(first.x, first.y);

        for (let pi = 1; pi < points.length; pi++) {
          const current = moved(points[pi]);
          ctx.lineTo(current.x, current.y);
        }

        ctx.stroke();
      }
    };

    const updateMousePosition = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const mouse = mouseRef.current;

      mouse.x = clientX - rect.left;
      mouse.y = clientY - rect.top;

      if (!mouse.set) {
        mouse.sx = mouse.x;
        mouse.sy = mouse.y;
        mouse.lx = mouse.x;
        mouse.ly = mouse.y;
        mouse.set = true;
      }

      container.style.setProperty("--x", `${mouse.sx}px`);
      container.style.setProperty("--y", `${mouse.sy}px`);
    };

    const onMouseMove = (e: MouseEvent) => {
      updateMousePosition(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const touch = e.touches[0];
      if (touch) updateMousePosition(touch.clientX, touch.clientY);
    };

    let resizeRaf: number | null = null;
    const onResize = () => {
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = null;
        setSize();
        buildLines();
        drawLines();
      });
    };

    const onVisibilityChange = () => {
      pausedRef.current = document.hidden;
    };

    const tick = (time: number) => {
      rafRef.current = requestAnimationFrame(tick);

      if (pausedRef.current) return;

      const mouse = mouseRef.current;

      mouse.sx += (mouse.x - mouse.sx) * 0.1;
      mouse.sy += (mouse.y - mouse.sy) * 0.1;

      const dx = mouse.x - mouse.lx;
      const dy = mouse.y - mouse.ly;
      const d = Math.hypot(dx, dy);

      mouse.v = d;
      mouse.vs += (d - mouse.vs) * 0.1;
      if (mouse.vs > 100) mouse.vs = 100;

      mouse.lx = mouse.x;
      mouse.ly = mouse.y;
      mouse.a = Math.atan2(dy, dx);

      movePoints(time);
      drawLines();
    };

    setSize();
    buildLines();

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    container.addEventListener("touchmove", onTouchMove, { passive: false });

    if (!reducedMotion) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      drawLines();
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      container.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="wave-background"
      className={cn(
        "waves-component pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      style={
        {
          backgroundColor,
          "--x": "-0.5rem",
          "--y": "50%",
        } as React.CSSProperties
      }
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        aria-hidden="true"
      />
      {pointerSize > 0 && (
        <div
          className="pointer-dot"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: `${pointerSize}rem`,
            height: `${pointerSize}rem`,
            background: strokeColor,
            borderRadius: "50%",
            transform:
              "translate3d(calc(var(--x) - 50%), calc(var(--y) - 50%), 0)",
            willChange: "transform",
          }}
        />
      )}
    </div>
  );
}
