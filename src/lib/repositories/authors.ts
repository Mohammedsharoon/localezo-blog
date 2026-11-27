import { mockAuthors, mockPosts } from "../mock-data";
import type { Author } from "../types";

export function getAuthors(): readonly Author[] {
  return mockAuthors;
}

export function getAuthorById(id: string): Author | undefined {
  return getAuthors().find((author) => author.id === id);
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return getAuthors().find((author) => author.slug === slug);
}

export function hasApprovedAuthorPosts(authorId: string): boolean {
  return mockPosts.some(
    (post) => post.authorId === authorId && post.isPublished && post.isIndexed,
  );
}

export function isAuthorIndexable(author: Author): boolean {
  return author.isIndexed && hasApprovedAuthorPosts(author.id);
}

export function getIndexableAuthors(): readonly Author[] {
  return getAuthors().filter(isAuthorIndexable);
}
