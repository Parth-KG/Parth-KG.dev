"use client";

import { CodeIcon } from "lucide-react";
import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";

import { useReducedMotionLive } from "@/hooks/use-reduced-motion";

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
 * One large frame on the left showing the whole picture, uncropped, and the
 * other pictures as small boxes stacked on the right. Click a box: it takes
 * the large frame and the picture that was there joins the boxes.
 */
export function StripReel({ items, className }: { items: Strip[]; className?: string }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotionLive();
  const current = items[open];
  const rest = items.map((s, i) => ({ s, i })).filter(({ i }) => i !== open);

  return (
    <div className={cn("grid gap-3 sm:grid-cols-[minmax(0,1fr)_8.5rem]", className)}>
      <figure className="m-0 min-w-0">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-muted/40">
          <motion.div
            key={current.label}
            className="absolute inset-0"
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {current.code ? (
              <div className="absolute inset-0 flex flex-col bg-background">
                <div className="border-b border-edge px-4 py-2 font-mono text-xs text-muted-foreground">{current.code.file}</div>
                <pre className="grow overflow-auto p-4 font-mono text-xs leading-[1.5] text-foreground/90">
                  <code>{current.code.text}</code>
                </pre>
              </div>
            ) : current.src ? (
              <Picture s={current} sizes="(min-width: 768px) 600px, 100vw" fit="object-contain" priority={open === 0} />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center font-mono text-xs tracking-[.08em] text-muted-foreground uppercase">
                screenshot pending
              </span>
            )}
          </motion.div>
        </div>
        <figcaption className="mt-2 font-mono text-xs text-muted-foreground">{current.label}</figcaption>
      </figure>

      {/* The boxes: a column beside the frame on wide screens, a row under it on phones. */}
      <ul className="flex gap-2 max-sm:h-20 sm:flex-col sm:pb-6">
        {rest.map(({ s, i }) => (
          <motion.li
            key={s.label}
            layout={!reduce}
            transition={{ type: "spring", stiffness: 240, damping: 30 }}
            className="min-h-0 min-w-0 flex-1"
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Show: ${s.label}`}
              className="relative block h-full w-full overflow-hidden rounded-lg border border-border bg-muted/40 opacity-75 transition-[border-color,opacity] hover:border-info hover:opacity-100 focus-visible:opacity-100"
            >
              {s.code ? (
                <span aria-hidden className="absolute inset-0 block overflow-hidden bg-background p-1.5 text-left">
                  {/* A tiny picture of the code itself, so the box doesn't read as empty. */}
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
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
