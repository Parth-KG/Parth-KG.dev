"use client";

import { useEffect, useRef } from "react";
import { cn as cx } from "@/lib/utils";
import { useReducedMotionLive } from "@/hooks/use-reduced-motion";

type Props = {
  children: React.ReactNode;
  /** Line colour. */
  color?: string;
  /** Length (px) of each spark line at the moment it's born; it shrinks to 0. */
  size?: number;
  /** How far (px) the sparks travel from the click point. */
  radius?: number;
  /** Number of lines, spread evenly around the circle. */
  count?: number;
  /** Lifetime of one burst, ms. */
  duration?: number;
  /** Line thickness, px. */
  thickness?: number;
  className?: string;
};

type Burst = { x: number; y: number; born: number };

/**
 * A ring of short lines that shoot out from the click point and shrink to
 * nothing as they go (ease-out: fast start, soft landing).
 *
 * Unlike a canvas the size of the wrapper, this canvas overhangs the wrapper
 * by `radius + size` on every side, so a burst near an edge never gets cut
 * off. The draw loop only runs while a burst is alive.
 *
 * Keyboard activation (Enter/Space fires a click with detail 0) bursts from
 * the centre instead of the top-left corner.
 */
export function ClickSpark({
  children,
  color = "#fff",
  size = 10,
  radius = 20,
  count = 8,
  duration = 400,
  thickness = 2,
  className,
}: Props) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bursts = useRef<Burst[]>([]);
  const frame = useRef(0);
  const reduce = useReducedMotionLive();
  const pad = Math.ceil(radius + size + thickness + 2);

  // Keep the canvas backing store matched to its CSS size (capped at 2x DPR).
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = wrap.offsetWidth + pad * 2;
      const h = wrap.offsetHeight + pad * 2;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [pad]);

  const draw = (now: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;

    bursts.current = bursts.current.filter((b) => now - b.born < duration);
    for (const b of bursts.current) {
      const t = (now - b.born) / duration;
      const eased = t * (2 - t); // ease-out quad
      const travel = eased * radius;
      const len = size * (1 - eased);
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        ctx.beginPath();
        ctx.moveTo(b.x + travel * cos, b.y + travel * sin);
        ctx.lineTo(b.x + (travel + len) * cos, b.y + (travel + len) * sin);
        ctx.stroke();
      }
    }

    frame.current = bursts.current.length ? requestAnimationFrame(draw) : 0;
  };

  const onClick = (e: React.MouseEvent) => {
    if (reduce) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const r = canvas.getBoundingClientRect();
    const fromKeyboard = e.detail === 0;
    const x = fromKeyboard ? r.width / 2 : e.clientX - r.left;
    const y = fromKeyboard ? r.height / 2 : e.clientY - r.top;
    bursts.current.push({ x, y, born: performance.now() });
    if (!frame.current) frame.current = requestAnimationFrame(draw);
  };

  return (
    <span ref={wrapRef} onClick={onClick} className={cx("relative inline-block", className)}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute z-[1]"
        style={{ inset: -pad, width: `calc(100% + ${pad * 2}px)`, height: `calc(100% + ${pad * 2}px)` }}
      />
    </span>
  );
}
