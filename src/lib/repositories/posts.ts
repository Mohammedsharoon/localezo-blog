import { mockPosts } from "../mock-data";
import type { BlogPost, ResolvedBlogPost } from "../types";
import { getAuthorById } from "./authors";
import { getCategoryById, getCategoryBySlug } from "./categories";

function resolvePost(post: BlogPost): ResolvedBlogPost | undefined {
  const category = getCategoryById(post.categoryId);
  const author = getAuthorById(post.authorId);

  if (!category || !author) return undefined;

  return { ...post, category, author };
}

function sortByPublishedDesc(left: ResolvedBlogPost, right: ResolvedBlogPost): number {
  const leftDate = left.publishedAt ?? "";
  const rightDate = right.publishedAt ?? "";
  return (
    rightDate.localeCompare(leftDate) ||
    right.updatedAt.localeCompare(left.updatedAt) ||
    left.id.localeCompare(right.id)
  );
}

/** Internal-only: includes drafts. Public callers must use the filtered exports below. */
function getAllPosts(): readonly ResolvedBlogPost[] {
  return mockPosts.flatMap((post) => {
    const resolved = resolvePost(post);
    return resolved ? [resolved] : [];
  });
}

export function getPublishedPosts(): readonly ResolvedBlogPost[] {
  return getAllPosts()
    .filter((post) => post.isPublished)
    .sort(sortByPublishedDesc);
}

export function getIndexablePosts(): readonly ResolvedBlogPost[] {
  return getAllPosts()
    .filter((post) => post.isPublished && post.isIndexed)
    .sort(sortByPublishedDesc);
}

export function getPostById(id: string): ResolvedBlogPost | undefined {
  return getPublishedPosts().find((post) => post.id === id);
}

export function getPostBySlug(slug: string): ResolvedBlogPost | undefined {
  return getPublishedPosts().find((post) => post.slug === slug);
}

export function getPostsByCategory(categorySlug: string): readonly ResolvedBlogPost[] {
  const category = getCategoryBySlug(categorySlug);
  if (!category) return [];

  return getPublishedPosts().filter((post) => post.categoryId === category.id);
}

export function getPostsByAuthorSlug(authorSlug: string): readonly ResolvedBlogPost[] {
  return getPublishedPosts().filter((post) => post.author.slug === authorSlug);
}

export function getLatestPosts(limit: number): readonly ResolvedBlogPost[] {
  return getPublishedPosts().slice(0, limit);
}

/**
 * Deterministic related-post strategy:
 * 1. Prefer indexable posts in the same category.
 * 2. Fill remaining slots with indexable posts that share tag slugs.
 * 3. Tie-break by published date, updated date, then id.
 * The current post, drafts, and noindex posts are always excluded.
 *
 * Cluster model: Category = primary topic cluster, Tags = supporting subtopics,
 * Related posts = internal topical navigation.
 */
export function getRelatedPosts(
  postId: string,
  categoryId: string,
  limit = 2,
): readonly ResolvedBlogPost[] {
  const source = getPostById(postId);
  if (!source) return [];

  const candidates = getIndexablePosts().filter((post) => post.id !== postId);
  const selected: ResolvedBlogPost[] = [];

  const add = (post: ResolvedBlogPost): void => {
    if (selected.length >= limit) return;
    if (selected.some((item) => item.id === post.id)) return;
    selected.push(post);
  };

  candidates
    .filter((post) => post.categoryId === categoryId)
    .sort(sortByPublishedDesc)
    .forEach(add);

  if (selected.length < limit) {
    const sourceTags = new Set(source.tags);

    candidates
      .map((post) => ({
        post,
        sharedTags: post.tags.filter((tag) => sourceTags.has(tag)).length,
      }))
      .filter((entry) => entry.sharedTags > 0)
      .sort(
        (left, right) =>
          right.sharedTags - left.sharedTags || sortByPublishedDesc(left.post, right.post),
      )
      .forEach((entry) => add(entry.post));
  }

  return selected;
}
