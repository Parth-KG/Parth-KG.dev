import React from "react";

import { BLOG_HOST, fetchLatestHashnodePosts } from "@/features/blog/data/hashnode-latest";

import { BlogList } from "./blog-list";
import { Panel, PanelHeader, PanelTitle } from "./panel";

export async function Blog() {
  const { posts } = await fetchLatestHashnodePosts(5);

  return (
    <Panel id="blog">
      <PanelHeader>
        <PanelTitle>Blog</PanelTitle>
      </PanelHeader>
      <div className="p-4">
        <BlogList initial={posts} host={BLOG_HOST} />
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
