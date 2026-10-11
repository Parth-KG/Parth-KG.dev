"use client";

import { useEffect, useRef } from "react";
import { useFinePointer } from "@/hooks/use-fine-pointer";
import { cn as cx } from "@/lib/utils";
import { useReducedMotionLive } from "@/hooks/use-reduced-motion";

type Props = {
  children: React.ReactNode;
  /** How far (px) outside the element's box the pull starts. 60 for CTAs, 40 for small icons. */
  reach?: number;
  /** Divisor on the pointer's offset from centre. Pointer 60px right of centre with
   *  pull=6 moves the element 10px right. Lower = stronger. 6 for CTAs, 5 for icons. */
  pull?: number;
  /** Force it off (e.g. while its section is off screen). Touch and reduced motion
   *  already switch it off on their own. */
  disabled?: boolean;
  className?: string;
};

const ENGAGE = "transform 300ms ease-out";
const RELEASE = "transform 500ms ease-in-out";

/**
 * Magnetic hover. While the mouse is inside the element's box plus `reach`,
 * the element drifts toward it by offset/`pull`; outside, it eases home.
 *
 * Two spans on purpose: the OUTER one is measured and never moves, the INNER
 * one is translated. Measuring the moving element would feed its own offset
 * back into the maths and make it creep.
 *
 * Writes go straight to the DOM (no React state), at most once per frame.
 */
export function Magnetic({ children, reach = 60, pull = 6, disabled = false, className }: Props) {
  const outerRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const reduce = useReducedMotionLive();
  const off = disabled || !fine || !!reduce;

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    let engaged = false;
    let frame = 0;
    let px = 0;
    let py = 0;

    const release = () => {
      engaged = false;
      inner.style.transition = RELEASE;
      inner.style.transform = "translate3d(0, 0, 0)";
    };

    if (off) {
      release();
      return;
    }

    const update = () => {
      frame = 0;
      const r = outer.getBoundingClientRect();
      const dx = px - (r.left + r.width / 2);
      const dy = py - (r.top + r.height / 2);
      const inside = Math.abs(dx) < r.width / 2 + reach && Math.abs(dy) < r.height / 2 + reach;

      if (inside) {
        if (!engaged) {
          engaged = true;
          inner.style.transition = ENGAGE;
        }
        inner.style.transform = `translate3d(${dx / pull}px, ${dy / pull}px, 0)`;
      } else if (engaged) {
        release();
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => {
      if (engaged) release();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [off, reach, pull]);

  return (
    <span ref={outerRef} className={cx("inline-block", className)}>
      <span ref={innerRef} className="inline-block will-change-transform">
        {children}
      </span>
    </span>
  );
}
