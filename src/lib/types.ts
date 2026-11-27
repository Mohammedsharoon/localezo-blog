export interface Author {
  id: string;
  slug: string;
  name: string;
  bio: string;
  avatar: string | null;
  website: string | null;
  isIndexed: boolean;
}

/**
 * Primary topic cluster for articles. `parentId` supports the hierarchy
 * Parent Category → Child Category → Articles.
 *
 * `businessCategoryId` is reserved for the future Localezo business taxonomy.
 * The eventual business-category relationship may be many-to-many and must not
 * force `BlogPost.categoryId` into an array today.
 */
export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  parentId: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  isIndexed: boolean;
  createdAt: string;
  updatedAt: string;
  /**
   * Reserved for the future Localezo business-category relationship.
   * This ID references the main directory taxonomy without duplicating names.
   */
  businessCategoryId: string | null;
}

/**
 * Editorial article record. It contains all current article-quality fields and
 * intentionally has one primary `categoryId`. Supporting subtopics belong in
 * `tags`, and related posts provide internal topical navigation.
 *
 * Search intent is an editorial decision (Informational, Commercial
 * Investigation, Local Discovery, Transactional), not stored metadata.
 */
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  metaTitle: string | null;
  metaDescription: string | null;
  canonicalUrl: string | null;
  ogImage: string | null;
  publishedAt: string | null;
  updatedAt: string;
  isPublished: boolean;
  isIndexed: boolean;
  /** Primary blog category only; future business-category links may be many-to-many. */
  categoryId: string;
  authorId: string;
  /** Supporting subtopics for clustering; no public tag archive routes. */
  tags: string[];
  readingTimeMinutes: number;
}

/**
 * UI-facing post shape. Page components receive resolved relations from the
 * repository layer and do not know whether the source is mock data or a DB.
 */
export interface ResolvedBlogPost extends BlogPost {
  category: Category;
  author: Author;
}

/**
 * Supporting subtopic used for content clustering and deterministic related
 * posts. Tags are internal taxonomy and are never public archive pages.
 */
export interface Tag {
  id: string;
  slug: string;
  name: string;
  isIndexed: boolean;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface TableOfContentsItem {
  id: string;
  label: string;
}

export type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

export interface JsonLdDocument {
  "@context": "https://schema.org";
  "@graph": JsonLdValue[];
}
