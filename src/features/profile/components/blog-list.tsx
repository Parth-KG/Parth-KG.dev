"use client";

import { useEffect, useState } from "react";

import {
  HASHNODE_ENDPOINT,
  HASHNODE_POSTS_QUERY,
  type HashnodePostSummary,
  postsFromGraphQL,
} from "@/features/blog/data/hashnode-latest";

/** Dates are formatted in UTC so the server and the browser print the same day. */
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { year: "numeric", month: "short", day: "2-digit", timeZone: "UTC" });

/**
 * Starts with the posts the server found, then asks Hashnode again from the
 * browser and shows the newer list if there is one. A failed request changes nothing.
 */
export function BlogList({ initial, host }: { initial: HashnodePostSummary[]; host: string }) {
  const [posts, setPosts] = useState(initial);

  useEffect(() => {
    const controller = new AbortController();
    fetch(HASHNODE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: HASHNODE_POSTS_QUERY, variables: { host, first: initial.length || 5 } }),
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const latest = postsFromGraphQL(json, host);
        if (latest.length > 0 && latest[0].publishedAt >= (initial[0]?.publishedAt ?? "")) setPosts(latest);
      })
      .catch(() => {
        /* offline or refused: keep what the server sent */
      });
    return () => controller.abort();
  }, [host, initial]);

  return (
    <ul className="space-y-3">
      {posts.map((p) => (
        <li key={p.url} className="group">
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded border border-transparent px-2 py-1 transition-colors hover:border-edge hover:bg-accent/40"
          >
            <span className="text-sm leading-tight font-medium group-hover:underline">{p.title}</span>
            <br />
            <time className="text-xs tracking-wide text-muted-foreground uppercase" dateTime={p.publishedAt}>
              {formatDate(p.publishedAt)}
            </time>
          </a>
        </li>
      ))}
    </ul>
  );
}
