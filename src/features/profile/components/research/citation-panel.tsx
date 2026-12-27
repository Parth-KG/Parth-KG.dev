"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CitationPanel({
  citation,
}: {
  citation: { text: string; bibtex: string; preprintDoi: string };
}) {
  const [tab, setTab] = useState<"text" | "bibtex">("text");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copy = async () => {
    const value = tab === "text" ? citation.text : citation.bibtex;
    let ok = false;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {
      /* clipboard blocked or missing: say so below, the text is still selectable */
    }
    setCopyState(ok ? "copied" : "failed");
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState("idle"), ok ? 1600 : 8000);
  };

  const copied = copyState === "copied";

  return (
    <div className="overflow-hidden rounded-lg border border-edge">
      <div className="flex items-center justify-between gap-2 border-b border-edge bg-code px-2">
        <div className="flex" role="tablist" aria-label="Citation format">
          {(["text", "bibtex"] as const).map((t) => (
            <button
              key={t}
              role="tab"
              type="button"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn(
                "border-b-2 px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground",
                tab === t ? "border-info text-foreground" : "border-transparent"
              )}
            >
              {t === "text" ? "cite.txt" : "cite.bib"}
            </button>
          ))}
        </div>
        <Button size="sm" variant="secondary" onClick={copy} className="my-1.5">
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? "Copied" : "Copy citation"}
        </Button>
      </div>
      {/* Always mounted, so a screen reader announces the message when it appears. */}
      <div role="status" aria-live="polite">
        {copyState === "failed" && (
          <p className="border-b border-edge px-3 py-2 font-mono text-xs text-foreground">
            Copy did not work in this browser. Select the citation below and copy it by hand.
          </p>
        )}
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap text-code-foreground">
        {tab === "text" ? citation.text : citation.bibtex}
      </pre>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-edge px-3 py-2 font-mono text-xs text-muted-foreground">
        <a
          className="underline underline-offset-4 hover:text-foreground"
          href={`https://doi.org/${citation.preprintDoi}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Earlier preprint, doi:{citation.preprintDoi}
        </a>
        <span>PDF on request</span>
      </div>
    </div>
  );
}
