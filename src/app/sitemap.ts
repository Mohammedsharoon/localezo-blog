import type { MetadataRoute } from "next";
import { getAuthorPosts, getIndexableAuthors } from "@/lib/authors";
import { getCategoryLastModified, getIndexableCategories } from "@/lib/categories";
import { getIndexablePosts } from "@/lib/posts";
import { absoluteUrl, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.allowIndexing) {
    return [];
  }

  const indexablePosts = getIndexablePosts();
  const latestPostDate = indexablePosts
    .map((post) => post.updatedAt)
    .sort((left, right) => left.localeCompare(right))
    .at(-1);

  const indexDate = latestPostDate ? new Date(latestPostDate) : undefined;

  const staticEntries: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), ...(indexDate ? { lastModified: indexDate } : {}) },
    { url: absoluteUrl("/blog"), ...(indexDate ? { lastModified: indexDate } : {}) },
    { url: absoluteUrl("/about") },
    { url: absoluteUrl("/contact") },
    { url: absoluteUrl("/privacy-policy") },
    { url: absoluteUrl("/terms") },
  ];

  const postEntries: MetadataRoute.Sitemap = indexablePosts.map((post) => ({
    url: post.canonicalUrl ?? absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.updatedAt),
  }));

  const categoryEntries: MetadataRoute.Sitemap = getIndexableCategories().map((category) => {
    const modifiedAt = getCategoryLastModified(category.slug);

    return {
      url: absoluteUrl(`/category/${category.slug}`),
      ...(modifiedAt ? { lastModified: new Date(modifiedAt) } : {}),
    };
  });

  const authorEntries: MetadataRoute.Sitemap = getIndexableAuthors().map((author) => {
    const modifiedAt = getAuthorPosts(author.slug)
      .filter((post) => post.isIndexed)
      .map((post) => post.updatedAt)
      .sort((left, right) => left.localeCompare(right))
      .at(-1);

    return {
      url: absoluteUrl(`/author/${author.slug}`),
      ...(modifiedAt ? { lastModified: new Date(modifiedAt) } : {}),
    };
  });

  return [...staticEntries, ...postEntries, ...categoryEntries, ...authorEntries];
}
