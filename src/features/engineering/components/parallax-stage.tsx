"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import { useFinePointer } from "@/hooks/use-fine-pointer";
import { useReducedMotionLive } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * Writes the pointer position into two CSS variables once per frame; the
 * scene tilts ±4° and ±5° and each Layer slides by its depth, all in CSS,
 * so nothing re-renders while the pointer moves. Off on touch and under
 * reduced motion.
 */
export function ParallaxStage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const fine = useFinePointer();
  const reduced = useReducedMotionLive();
  const live = fine && !reduced;

  const write = (mx: number, my: number) => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      ref.current?.style.setProperty("--mx", mx.toFixed(3));
      ref.current?.style.setProperty("--my", my.toFixed(3));
    });
  };

  useEffect(() => {
    if (!live) write(0, 0);
    return () => cancelAnimationFrame(raf.current);
  }, [live]);

  return (
    <div
      ref={ref}
      className={cn("relative select-none", className)}
      style={{ perspective: 1300 }}
      onPointerMove={(e) => {
        if (!live || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        write(((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2);
      }}
      onPointerLeave={() => write(0, 0)}
    >
      <div
        className="absolute inset-0"
        style={{
          transform: "rotateX(calc(var(--my, 0) * -4deg)) rotateY(calc(var(--mx, 0) * 5deg))",
          transformStyle: "preserve-3d",
          transition: "transform 250ms ease-out",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** One layer. Bigger depth moves further with the pointer; negative moves against it. */
export function Layer({
  depth,
  className,
  style,
  children,
}: {
  depth: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={cn("absolute will-change-transform", className)}
      style={{
        ...style,
        transform: `translate3d(calc(var(--mx, 0) * ${depth}px), calc(var(--my, 0) * ${depth}px), 0)`,
        transition: "transform 180ms ease-out",
      }}
    >
      {children}
    </div>
  );
}
