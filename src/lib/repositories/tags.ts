import { mockTags } from "../mock-data";
import type { Tag } from "../types";
import { getPublishedPosts } from "./posts";

export function getTags(): readonly Tag[] {
  return mockTags;
}

export function getTagById(id: string): Tag | undefined {
  return getTags().find((tag) => tag.id === id);
}

export function getTagBySlug(slug: string): Tag | undefined {
  return getTags().find((tag) => tag.slug === slug);
}

export function getPostsByTagSlug(slug: string) {
  return getPublishedPosts().filter((post) => post.tags.includes(slug));
}

export function getIndexableTags(): readonly Tag[] {
  return getTags().filter(
    (tag) =>
      tag.isIndexed &&
      getPublishedPosts().some((post) => post.isIndexed && post.tags.includes(tag.slug)),
  );
}
