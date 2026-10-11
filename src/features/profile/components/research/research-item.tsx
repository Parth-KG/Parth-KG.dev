"use client";

import { ChevronsDownUpIcon, ChevronsUpDownIcon, LinkIcon } from "lucide-react";
import React from "react";

import { Markdown } from "@/components/markdown";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { Tag } from "@/components/ui/tag";
import { SimpleTooltip } from "@/components/ui/tooltip";
import { Prose } from "@/components/ui/typography";

import type { ResearchItem as ResearchItemType } from "../../data/research";
import { CitationPanel } from "./citation-panel";

export function ResearchItem({
  className,
  item,
}: {
  className?: string;
  item: ResearchItemType;
}) {
  return (
    <Collapsible defaultOpen={item.isExpanded} asChild>
      <div className={className}>
        <div className="flex items-center hover:bg-accent2">
          <div
            className="mx-4 flex size-6 shrink-0 items-center justify-center text-muted-foreground select-none"
            aria-hidden
          >
            <ResearchIcon id={item.id} />
          </div>

          <div className="flex-1 border-l border-dashed border-edge">
            <CollapsibleTrigger className="group/research flex w-full items-center gap-4 p-4 pr-2 text-left select-none">
              <div className="flex-1">
                <h3 className="mb-1 leading-snug font-medium text-balance">{item.title}</h3>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                  {item.meta.map((m, i) => (
                    <React.Fragment key={m}>
                      {i > 0 && (
                        <Separator className="data-[orientation=vertical]:h-4" orientation="vertical" />
                      )}
                      <span>{m}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {item.link && (
                <SimpleTooltip content="Open repository">
                  <a
                    className="relative flex size-6 shrink-0 items-center justify-center text-muted-foreground after:absolute after:-inset-2 hover:text-foreground"
                    href={item.link}
                    target="_blank"
                    rel="noopener"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <LinkIcon className="pointer-events-none size-4" />
                    <span className="sr-only">Open repository</span>
                  </a>
                </SimpleTooltip>
              )}

              <div className="shrink-0 text-muted-foreground [&_svg]:size-4" aria-hidden>
                <ChevronsDownUpIcon className="hidden group-data-[state=open]/research:block" />
                <ChevronsUpDownIcon className="hidden group-data-[state=closed]/research:block" />
              </div>
            </CollapsibleTrigger>
          </div>
        </div>

        <CollapsibleContent className="overflow-hidden duration-300 data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
          <div className="space-y-4 border-t border-dashed border-edge p-4">
            <Prose>
              <Markdown>{item.description}</Markdown>
            </Prose>

            {item.citation && <CitationPanel citation={item.citation} />}

            {item.skills.length > 0 && (
              <ul className="flex flex-wrap gap-1.5">
                {item.skills.map((skill) => (
                  <li key={skill} className="flex">
                    <Tag>{skill}</Tag>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

function ResearchIcon({ id }: { id: string }) {
  if (id === "flood") {
    return (
      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19h16M4 15c2-2 4-2 6 0s4 2 6 0 3-2 4-1M4 10c2-2 4-2 6 0s4 2 6 0 3-2 4-1" />
      </svg>
    );
  }
  if (id === "rag") {
    return (
      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 10h18M9 4v16" />
      </svg>
    );
  }
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18M3 12h18" />
    </svg>
  );
}
