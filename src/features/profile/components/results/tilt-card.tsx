"use client";

import { useRef, useState } from "react";

import { useFinePointer } from "@/hooks/use-fine-pointer";
import { useReducedMotionLive } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * A card that leans a few degrees toward the pointer (±3° by default) and
 * settles back with a soft overshoot. Flat on touch and under reduced motion.
 */
export function TiltCard({
  children,
  className,
  max = 6,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number } | null>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotionLive();
  const live = fine && !reduced;

  return (
    <div
      className="h-full"
      style={{ perspective: 1400 }}
      onPointerMove={(e) => {
        if (!live || e.pointerType !== "mouse") return;
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        setTilt({ rx: -y * max, ry: x * max });
      }}
      onPointerLeave={() => setTilt(null)}
    >
      <div
        ref={ref}
        className={cn("rounded-xl border border-edge bg-background p-5 pb-3", className)}
        style={{
          transform: tilt ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` : "rotateX(0deg) rotateY(0deg)",
          transition: tilt ? "transform 90ms ease-out" : "transform 500ms cubic-bezier(.2,.8,.2,1)",
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </div>
    </div>
  );
}
