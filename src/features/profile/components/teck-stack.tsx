import React from "react";

import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/utils";

import { TECH_STACK } from "../data/tech-stack";
import type { TechStack } from "../types/tech-stack";
import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel";

/** Text chips instead of skillicons.dev, so nothing loads from a third party. */
export function TeckStack({ items = TECH_STACK }: { items?: TechStack[] }) {
  return (
    <Panel id="stack">
      <PanelHeader>
        <PanelTitle>Stack</PanelTitle>
      </PanelHeader>

      <PanelContent
        className={cn(
          "[--pattern-foreground:var(--color-zinc-950)]/5 dark:[--pattern-foreground:var(--color-white)]/5",
          "bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center",
          "bg-zinc-950/0.75 dark:bg-white/0.75"
        )}
      >
        <ul className="flex flex-wrap gap-2 select-none">
          {items.map((tech) => (
            <li key={tech.key} className="flex">
              <a href={tech.href} target="_blank" rel="noopener noreferrer" aria-label={tech.title}>
                <Tag className="px-2.5 py-1.5 transition-colors hover:bg-accent">{tech.title}</Tag>
              </a>
            </li>
          ))}
        </ul>
      </PanelContent>
    </Panel>
  );
}
