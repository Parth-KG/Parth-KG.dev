// Latest posts from a Hashnode publication.
// On the server: the public GraphQL API, then the publication's RSS feed, then a
// committed list. The page also asks the API again from the reader's browser
// (see blog-list.tsx), so the list stays current even when the host's servers
// are refused by Hashnode.

import { BLOG_FALLBACK } from "./fallback";

export interface HashnodePostSummary {
  id: string;
  title: string;
  brief: string;
  publishedAt: string;
  url: string;
}

const PUBLICATION_HOST = process.env.HASHNODE_PUBLICATION_HOST ?? "parthkg.hashnode.dev";

export const HASHNODE_ENDPOINT = "https://gql.hashnode.com/";

export const HASHNODE_POSTS_QUERY = `#graphql
  query PublicationPosts($host: String!, $first: Int!) {
    publication(host: $host) {
      posts(first: $first) {
        edges {
          node { id title brief slug publishedAt url }
        }
      }
    }
  }
`;

/** Reads the posts out of a GraphQL response. Returns an empty list for anything unexpected. */
export function postsFromGraphQL(json: unknown, host: string): HashnodePostSummary[] {
  const edges =
    (json as { data?: { publication?: { posts?: { edges?: Array<{ node: HashnodePostSummary & { slug: string } }> } } } })
      ?.data?.publication?.posts?.edges ?? [];
  return edges
    .filter((e) => e?.node?.title && e.node.publishedAt)
    .map(({ node }) => ({
      id: node.id,
      title: node.title,
      brief: node.brief ?? "",
      publishedAt: node.publishedAt,
      url: node.url || `https://${host}/${node.slug}`,
    }));
}

const REVALIDATE = { revalidate: 60 * 60 * 6, tags: ["hashnode:latest"] };

async function fromGraphQL(limit: number): Promise<HashnodePostSummary[]> {
  const res = await fetch(HASHNODE_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": `parthkg-site (+https://${PUBLICATION_HOST})`,
    },
    body: JSON.stringify({ query: HASHNODE_POSTS_QUERY, variables: { host: PUBLICATION_HOST, first: limit } }),
    next: REVALIDATE,
  });
  const type = res.headers.get("content-type") ?? "";
  if (!res.ok || !type.includes("json")) {
    throw new Error(`Hashnode API ${res.status}, content-type ${type || "none"}`);
  }
  const posts = postsFromGraphQL(await res.json(), PUBLICATION_HOST);
  if (posts.length === 0) throw new Error("Hashnode API returned no posts");
  return posts;
}

const unwrap = (s: string) =>
  s
    .replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim();

/** Pulls title, link and date out of an RSS 2.0 feed. Exported for the feed fallback only. */
export function postsFromRss(xml: string, limit: number): HashnodePostSummary[] {
  const posts: HashnodePostSummary[] = [];
  for (const [, item] of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/g)) {
    const field = (name: string) => unwrap(item.match(new RegExp(`<${name}\\b[^>]*>([\\s\\S]*?)<\\/${name}>`))?.[1] ?? "");
    const title = field("title");
    const url = field("link");
    const date = new Date(field("pubDate"));
    if (!title || !url || Number.isNaN(date.getTime())) continue;
    posts.push({ id: url, title, brief: "", publishedAt: date.toISOString(), url });
  }
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, limit);
}

async function fromRss(limit: number): Promise<HashnodePostSummary[]> {
  const res = await fetch(`https://${PUBLICATION_HOST}/rss.xml`, {
    headers: { Accept: "application/rss+xml, application/xml, text/xml" },
    next: REVALIDATE,
  });
  if (!res.ok) throw new Error(`Hashnode RSS ${res.status}`);
  const posts = postsFromRss(await res.text(), limit);
  if (posts.length === 0) throw new Error("Hashnode RSS had no posts");
  return posts;
}

export async function fetchLatestHashnodePosts(
  limit = 5
): Promise<{ posts: HashnodePostSummary[]; live: boolean }> {
  try {
    return { live: true, posts: await fromGraphQL(limit) };
  } catch (apiError) {
    try {
      return { live: true, posts: await fromRss(limit) };
    } catch (rssError) {
      console.warn("Hashnode fetch failed, using the committed list:", apiError, rssError);
      return { live: false, posts: BLOG_FALLBACK.slice(0, limit) };
    }
  }
}

export const BLOG_HOST = PUBLICATION_HOST;
