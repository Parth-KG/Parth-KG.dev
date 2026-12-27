"use client";

import { CodeIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

export type Strip = {
  label: string;
  /** Path under /public. With `srcDark`, this one shows in the light theme. */
  src?: string;
  /** Optional dark-theme version of the same picture. */
  srcDark?: string;
  alt?: string;
  /** A code excerpt shown as text instead of a picture, so it follows the theme. */
  code?: { file: string; text: string };
};

function Picture({ s, sizes, fit, priority }: { s: Strip; sizes: string; fit: string; priority?: boolean }) {
  if (!s.src) return null;
  const alt = s.alt ?? s.label;
  if (!s.srcDark) return <Image src={s.src} alt={alt} fill sizes={sizes} className={fit} priority={priority} />;
  return (
    <>
      <Image src={s.src} alt={alt} fill sizes={sizes} className={cn(fit, "dark:hidden")} priority={priority} />
      <Image src={s.srcDark} alt={alt} fill sizes={sizes} className={cn(fit, "hidden dark:block")} priority={priority} />
    </>
  );
}

/**
 * One large frame that shows the whole picture, uncropped, with a row of
 * thumbnails under it. Click or focus a thumbnail to switch.
 */
export function StripReel({ items, className }: { items: Strip[]; className?: string }) {
  const [open, setOpen] = useState(0);
  const current = items[open];

  return (
    <div className={cn("space-y-3", className)}>
      <figure className="m-0">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted/40">
          {current.code ? (
            <div className="absolute inset-0 flex flex-col bg-background">
              <div className="border-b border-edge px-4 py-2 font-mono text-xs text-muted-foreground">{current.code.file}</div>
              <pre className="grow overflow-auto p-4 font-mono text-xs leading-[1.5] text-foreground/90">
                <code>{current.code.text}</code>
              </pre>
            </div>
          ) : current.src ? (
            <Picture key={current.src} s={current} sizes="(min-width: 768px) 736px, 100vw" fit="object-contain" priority={open === 0} />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center font-mono text-xs tracking-[.08em] text-muted-foreground uppercase">
              screenshot pending
            </span>
          )}
        </div>
        <figcaption className="mt-2 font-mono text-xs text-muted-foreground">{current.label}</figcaption>
      </figure>

      <ul className="flex gap-2">
        {items.map((s, i) => {
          const isOpen = open === i;
          return (
            <li key={s.label} className="min-w-0 flex-1">
              <button
                type="button"
                onClick={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                aria-pressed={isOpen}
                aria-label={`Show: ${s.label}`}
                className={cn(
                  "relative block aspect-[4/3] w-full overflow-hidden rounded-lg border bg-muted/40 transition-[border-color,opacity]",
                  isOpen ? "border-info opacity-100" : "border-border opacity-60 hover:opacity-100"
                )}
              >
                {s.code ? (
                  <span aria-hidden className="absolute inset-0 block overflow-hidden bg-background p-1.5 text-left">
                    {/* A tiny picture of the code itself, so the thumbnail doesn't read as empty. */}
                    <span className="block font-mono text-[4.5px] leading-[1.45] whitespace-pre text-muted-foreground">
                      {s.code.text.split("\n").slice(0, 24).join("\n")}
                    </span>
                    <CodeIcon className="absolute right-1 bottom-1 size-3.5 rounded-sm bg-background text-foreground" />
                  </span>
                ) : s.src ? (
                  <Picture s={{ ...s, alt: "" }} sizes="160px" fit="object-cover object-left-top" />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center font-mono text-xs text-muted-foreground uppercase">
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
