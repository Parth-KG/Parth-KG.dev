"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { useReducedMotionLive } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export type TermLine = { kind: "cmd" | "out" | "ok" | "dim"; text: string };

/**
 * Types a short session, 22ms per character (7ms on long lines), then a
 * 260ms pause after a command and 340ms after an output line. Starts when
 * scrolled into view; prints everything at once under reduced motion.
 */
export function Terminal({
  script,
  title,
  className,
}: {
  script: TermLine[];
  title: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3, once: true });
  const reduce = useReducedMotionLive();
  const [lines, setLines] = useState<TermLine[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setLines(script);
      setDone(true);
      return;
    }
    if (!inView) return;
    let cancelled = false;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    let i = 0;
    const next = () => {
      if (cancelled) return;
      if (i >= script.length) {
        setDone(true);
        return;
      }
      const line = script[i++];
      if (line.kind === "cmd") {
        const speed = line.text.length > 60 ? 7 : 22;
        let j = 0;
        setLines((l) => [...l, { kind: "cmd", text: "" }]);
        const typed = () => {
          if (cancelled) return;
          j++;
          const partial = line.text.slice(0, j);
          setLines((l) => [...l.slice(0, -1), { kind: "cmd", text: partial }]);
          if (j < line.text.length) later(typed, speed);
          else later(next, 260);
        };
        typed();
      } else {
        setLines((l) => [...l, line]);
        later(next, 340);
      }
    };
    later(next, 600);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [inView, reduce, script]);

  return (
    <div ref={ref} className={cn("flex min-w-0 flex-1 flex-col", className)}>
      <div className="flex items-center gap-2 border-b border-edge px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-muted-foreground/60" />
        <span className="size-2.5 rounded-full bg-muted-foreground/35" />
        <span className="size-2.5 rounded-full bg-muted-foreground/35" />
        <span className="ml-2 font-mono text-xs text-muted-foreground">{title}</span>
      </div>
      {/* The finished script sits invisibly in the same grid cell, so the box has its final height before the first character. */}
      <pre className="grid min-h-[232px] overflow-x-auto bg-code p-4 font-mono text-[13px] leading-[1.85] whitespace-pre-wrap">
        <div aria-hidden className="invisible col-start-1 row-start-1 min-w-0 select-none">
          {script.map((l, i) => (
            <div key={i}>
              {l.kind === "cmd" ? "→ " : ""}
              {l.text}
            </div>
          ))}
          <span className="inline-block h-[1.1em] w-[7px] translate-y-[3px]" />
        </div>
        <div className="col-start-1 row-start-1 min-w-0">
          {lines.map((l, i) => (
            <div
              key={i}
              className={cn(
                l.kind === "cmd" && "text-foreground",
                l.kind === "out" && "text-muted-foreground",
                l.kind === "ok" && "text-info-text",
                l.kind === "dim" && "text-muted-foreground"
              )}
            >
              {l.kind === "cmd" ? "→ " : ""}
              {l.text}
            </div>
          ))}
          {done && (
            <span
              aria-hidden
              className="inline-block h-[1.1em] w-[7px] translate-y-[3px] bg-muted-foreground motion-safe:animate-[caret_1.1s_step-end_infinite]"
            />
          )}
        </div>
      </pre>
    </div>
  );
}
