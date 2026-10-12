"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

export type Strip = {
  label: string;
  /** Path under /public. Leave empty for a labelled placeholder. */
  src?: string;
  alt?: string;
};

/**
 * A row of slices; one is open and lit from above, the rest are narrow
 * and grey. Hover (mouse), focus or tap opens a strip. `flex-grow` is
 * animated rather than a layout transform, so photos re-crop honestly.
 */
export function StripReel({ items, className }: { items: Strip[]; className?: string }) {
  const [open, setOpen] = useState(0);

  return (
    <div className={cn("flex h-[360px] gap-2 max-sm:h-[520px] max-sm:flex-col", className)}>
      {items.map((s, i) => {
        const isOpen = open === i;
        return (
          <button
            key={s.label}
            type="button"
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
            onFocus={() => setOpen(i)}
            onClick={() => setOpen(i)}
            aria-pressed={isOpen}
            className={cn(
              "relative isolate flex min-w-0 items-end overflow-hidden rounded-xl border border-border bg-muted p-3.5 text-left",
              "transition-[flex-grow] duration-700 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none",
              isOpen ? "grow-[6]" : "grow"
            )}
          >
            {s.src ? (
              <Image
                src={s.src}
                alt={s.alt ?? s.label}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className={cn(
                  "-z-10 object-cover transition-[filter,transform] duration-700 motion-reduce:transition-none",
                  isOpen ? "scale-100" : "scale-[1.08] brightness-[.6] grayscale"
                )}
              />
            ) : (
              <>
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-0 -z-10 transition-opacity duration-700",
                    "bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] [--pattern-foreground:var(--color-border)]/70",
                    isOpen ? "opacity-100" : "opacity-50"
                  )}
                />
                <span
                  className={cn(
                    "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-dashed border-border bg-background px-2.5 py-1.5 font-mono text-[11px] tracking-[.08em] whitespace-nowrap text-muted-foreground uppercase transition-opacity delay-300 duration-400",
                    isOpen ? "opacity-100" : "opacity-0"
                  )}
                >
                  screenshot pending
                </span>
              </>
            )}
            <span
              aria-hidden
              className={cn(
                "absolute inset-x-0 top-0 h-0.5 origin-left bg-info transition-transform delay-150 duration-700 ease-[cubic-bezier(.16,1,.3,1)]",
                isOpen ? "scale-x-100" : "scale-x-0"
              )}
            />
            <span
              className={cn(
                "relative font-mono text-[11px] tracking-[.08em] text-foreground uppercase transition-all",
                s.src && "rounded-md bg-background/85 px-2 py-1 backdrop-blur-sm",
                isOpen ? "" : "rotate-180 [writing-mode:vertical-rl] max-sm:rotate-0 max-sm:[writing-mode:horizontal-tb]"
              )}
            >
              {s.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
