"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CitationPanel({
  citation,
}: {
  citation: { text: string; bibtex: string; preprintDoi: string };
}) {
  const [tab, setTab] = useState<"text" | "bibtex">("text");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const value = tab === "text" ? citation.text : citation.bibtex;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      /* clipboard blocked: the text is still selectable below */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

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
