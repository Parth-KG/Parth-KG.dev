import React from "react";

import { BLOG_HOST, fetchLatestHashnodePosts } from "@/features/blog/data/hashnode-latest";

import { Panel, PanelHeader, PanelTitle } from "./panel";

export async function Blog() {
  const { posts } = await fetchLatestHashnodePosts(5);

  return (
    <Panel id="blog">
      <PanelHeader>
        <PanelTitle>Blog</PanelTitle>
      </PanelHeader>
      <div className="p-4">
        <ul className="space-y-3">
          {posts.map((p) => (
            <li key={p.id} className="group">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded border border-transparent px-2 py-1 transition-colors hover:border-edge hover:bg-accent/40"
              >
                <span className="text-sm leading-tight font-medium group-hover:underline">
                  {p.title}
                </span>
                <br />
                <time className="text-[11px] tracking-wide text-muted-foreground uppercase">
                  {new Date(p.publishedAt).toLocaleDateString("en-GB", {
                    year: "numeric",
                    month: "short",
                    day: "2-digit",
                  })}
                </time>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-4 text-right">
          <a
            href={`https://${BLOG_HOST}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground underline hover:text-foreground"
          >
            View all 20+ on Hashnode →
          </a>
        </div>
      </div>
    </Panel>
  );
}
