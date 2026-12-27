// Latest posts from a Hashnode publication, via the public GraphQL API.
// Falls back to a committed list when the request fails at build time.

import { BLOG_FALLBACK } from "./fallback";

export interface HashnodePostSummary {
  id: string;
  title: string;
  brief: string;
  publishedAt: string;
  url: string;
}

const PUBLICATION_HOST = process.env.HASHNODE_PUBLICATION_HOST ?? "parthkg.hashnode.dev";

const QUERY = `#graphql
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

export async function fetchLatestHashnodePosts(
  limit = 5
): Promise<{ posts: HashnodePostSummary[]; live: boolean }> {
  try {
    const res = await fetch("https://gql.hashnode.com/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": `parthkg-site (+https://${PUBLICATION_HOST})`,
      },
      body: JSON.stringify({ query: QUERY, variables: { host: PUBLICATION_HOST, first: limit } }),
      next: { revalidate: 60 * 60 * 6, tags: ["hashnode:latest"] },
    });
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !type.includes("json")) {
      throw new Error(`Hashnode ${res.status}, content-type ${type || "none"}`);
    }
    const json = await res.json();
    const edges: Array<{ node: HashnodePostSummary & { slug: string } }> =
      json?.data?.publication?.posts?.edges ?? [];
    if (edges.length === 0) throw new Error("Hashnode returned no posts");
    return {
      live: true,
      posts: edges.map(({ node }) => ({
        id: node.id,
        title: node.title,
        brief: node.brief,
        publishedAt: node.publishedAt,
        url: node.url || `https://${PUBLICATION_HOST}/${node.slug}`,
      })),
    };
  } catch (err) {
    console.warn("Hashnode fetch failed, using the committed list:", err);
    return { live: false, posts: BLOG_FALLBACK.slice(0, limit) };
  }
}

export const BLOG_HOST = PUBLICATION_HOST;
