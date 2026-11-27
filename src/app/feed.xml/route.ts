import { getIndexablePosts } from "@/lib/posts";
import { absoluteUrl, isPubliclyIndexable, siteConfig } from "@/lib/site";
import type { ResolvedBlogPost } from "@/lib/types";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRssDate(value: string): string {
  return new Date(value).toUTCString();
}

function getPostUrl(post: ResolvedBlogPost): string {
  return post.canonicalUrl ?? absoluteUrl(`/blog/${post.slug}`);
}

type FeedPost = ResolvedBlogPost & { publishedAt: string };

export function GET(): Response {
  const posts: readonly FeedPost[] = getIndexablePosts().filter(
    (post): post is FeedPost => post.publishedAt !== null && isPubliclyIndexable(post),
  );
  const channelLink = absoluteUrl("/");
  const feedLink = absoluteUrl("/feed.xml");
  const lastBuildDate = posts
    .map((post) => post.updatedAt)
    .sort((left, right) => left.localeCompare(right))
    .at(-1);

  const items = posts
    .map((post) => {
      const url = getPostUrl(post);

      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${escapeXml(toRssDate(post.publishedAt))}</pubDate>`,
        `      <description>${escapeXml(post.excerpt)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(siteConfig.name)}</title>`,
    `    <link>${escapeXml(channelLink)}</link>`,
    `    <description>${escapeXml(siteConfig.description)}</description>`,
    "    <language>en-us</language>",
    `    <atom:link href="${escapeXml(feedLink)}" rel="self" type="application/rss+xml" />`,
    lastBuildDate ? `    <lastBuildDate>${escapeXml(toRssDate(lastBuildDate))}</lastBuildDate>` : "",
    items,
    "  </channel>",
    "</rss>",
    "",
  ]
    .filter((line) => line !== "")
    .join("\n");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
