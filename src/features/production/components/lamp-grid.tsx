"use client";

import { motion, useInView } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

import { useReducedMotionLive } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export type LampItem = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  href: string;
  icon?: React.ReactNode;
};

const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

/** Each quadrant's light comes from its inner corner, pointing at the centre. */
const ORIGIN = ["100% 100%", "0% 100%", "100% 0%", "0% 0%"] as const;

/**
 * A 2×2 board with exactly one quadrant lit. One light element glides
 * between quadrants (Motion layoutId, spring 240/30). It walks every
 * `rotateMs` while on screen; hover or focus grabs it; leaving resumes
 * the walk from there. Reduced motion: no walk, no glide; hover still picks.
 * Re-tokened from the DevFest kit: one zinc highlight instead of four colours.
 */
export function LampGrid({
  items,
  rotateMs = 4200,
  className,
}: {
  items: LampItem[];
  rotateMs?: number;
  className?: string;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const lampId = useId();
  const reduce = useReducedMotionLive();
  const inView = useInView(boardRef, { amount: 0.55 });
  const [lit, setLit] = useState<string | null>(null);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (inView && lit === null) setLit(items[0]?.id ?? null);
  }, [inView, lit, items]);

  useEffect(() => {
    if (!inView || reduce || held) return;
    const t = setInterval(() => {
      setLit((cur) => {
        const at = items.findIndex((x) => x.id === cur);
        return items[(at + 1) % items.length].id;
      });
    }, rotateMs);
    return () => clearInterval(t);
  }, [inView, reduce, held, items, rotateMs]);

  const pick = (id: string | null) => {
    setHeld(id !== null);
    if (id) setLit(id);
  };

  return (
    <div ref={boardRef} className={cn("relative isolate", className)}>
      <ul className="grid grid-cols-1 gap-px bg-edge sm:grid-cols-2 sm:grid-rows-2">
        {items.map((item, i) => {
          const isLit = lit === item.id;
          const dim = lit !== null && !isLit;
          return (
            <li key={item.id} className="relative isolate bg-background">
              {isLit && (
                <motion.span
                  aria-hidden="true"
                  layoutId={lampId}
                  className="pointer-events-none absolute inset-0 -z-10"
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 30 }}
                  style={{
                    background: `radial-gradient(105% 85% at ${ORIGIN[i % 4]}, color-mix(in oklch, var(--accent), var(--foreground) 10%), transparent 72%)`,
                  }}
                />
              )}

              <a
                href={item.href}
                target="_blank"
                rel="noopener"
                onPointerEnter={(e) => e.pointerType === "mouse" && pick(item.id)}
                onPointerLeave={(e) => e.pointerType === "mouse" && pick(null)}
                onFocus={() => pick(item.id)}
                onBlur={() => pick(null)}
                className="relative flex h-full min-h-[200px] flex-col gap-2 p-5 outline-offset-[-4px]"
              >
                {item.icon && (
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-5 right-5 size-7 text-muted-foreground"
                    initial={false}
                    animate={{ opacity: isLit ? 1 : dim ? 0.32 : 0.6, scale: isLit ? 1.08 : 1 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.6, ease: EASE_EXPO }}
                  >
                    {item.icon}
                  </motion.div>
                )}

                <p className="pr-10 font-mono text-[11px] tracking-[.08em] text-muted-foreground uppercase">
                  {item.kicker}
                </p>
                <h3 className={cn("text-lg leading-snug font-medium underline-offset-4", isLit && "underline")}>
                  {item.title}
                </h3>
                <p
                  className={cn(
                    "text-sm leading-relaxed transition-colors duration-500",
                    isLit ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {item.body}
                </p>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
