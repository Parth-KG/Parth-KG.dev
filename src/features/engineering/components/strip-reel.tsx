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
 * One large frame that shows the whole picture, uncropped, with a row of
 * thumbnails under it. Click or focus a thumbnail to switch; click the
 * frame to open the image at full size in a new tab.
 */
export function StripReel({ items, className }: { items: Strip[]; className?: string }) {
  const [open, setOpen] = useState(0);
  const current = items[open];

  return (
    <div className={cn("space-y-3", className)}>
      <figure className="m-0">
        <a
          href={current.src ?? "#"}
          target={current.src ? "_blank" : undefined}
          rel="noopener noreferrer"
          aria-label={current.src ? `Open full size: ${current.label}` : undefined}
          className="relative block aspect-[4/3] overflow-hidden rounded-xl border border-border bg-zinc-950"
        >
          {current.src ? (
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt ?? current.label}
              fill
              sizes="(min-width: 768px) 736px, 100vw"
              className="object-contain"
              priority={open === 0}
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center font-mono text-xs tracking-[.08em] text-muted-foreground uppercase">
              screenshot pending
            </span>
          )}
        </a>
        <figcaption className="mt-2 font-mono text-xs text-muted-foreground">{current.label}</figcaption>
      </figure>

      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {items.map((s, i) => {
          const isOpen = open === i;
          return (
            <li key={s.label}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                aria-pressed={isOpen}
                aria-label={`Show: ${s.label}`}
                className={cn(
                  "relative block aspect-[4/3] w-full overflow-hidden rounded-lg border bg-zinc-950 transition-[border-color,opacity]",
                  isOpen ? "border-info opacity-100" : "border-border opacity-60 hover:opacity-100"
                )}
              >
                {s.src ? (
                  <Image src={s.src} alt="" fill sizes="184px" className="object-cover" />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-muted-foreground uppercase">
                    pending
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
