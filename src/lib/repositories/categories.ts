import { mockCategories, mockPosts } from "../mock-data";
import type { Category } from "../types";

export function getCategories(): readonly Category[] {
  return mockCategories;
}

export function getCategoryById(id: string): Category | undefined {
  return getCategories().find((category) => category.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return getCategories().find((category) => category.slug === slug);
}

/** Child categories implement Parent Category → Child Category → Articles. */
export function getChildCategories(parentId: string): readonly Category[] {
  return getCategories().filter((category) => category.parentId === parentId);
}

export function getRootCategories(): readonly Category[] {
  return getCategories().filter((category) => category.parentId === null);
}

/** A category is useful only when it has at least one published, indexable article. */
export function hasCategoryContent(categoryId: string): boolean {
  return mockPosts.some(
    (post) => post.categoryId === categoryId && post.isPublished && post.isIndexed,
  );
}

export function isCategoryIndexable(category: Category): boolean {
  return category.isIndexed && hasCategoryContent(category.id);
}

export function getIndexableCategories(): readonly Category[] {
  return getCategories().filter(isCategoryIndexable);
}

export function getCategoryLastModified(slug: string): string | undefined {
  const category = getCategoryBySlug(slug);
  if (!category) return undefined;

  const dates = mockPosts
    .filter(
      (post) =>
        post.categoryId === category.id && post.isPublished && post.isIndexed && post.publishedAt,
    )
    .map((post) => post.updatedAt)
    .sort((left, right) => left.localeCompare(right));

  return dates[dates.length - 1];
}
