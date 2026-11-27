/**
 * DEVELOPMENT / DEMO DATA ONLY
 *
 * This module contains raw records for the mock repository implementation.
 * It is intentionally small, clearly labelled, and free of businesses,
 * reviews, statistics, or approved editorial claims.
 *
 * Page components must not import this module directly. Use src/lib/posts.ts,
 * src/lib/categories.ts, src/lib/authors.ts, or src/lib/tags.ts instead.
 */

import type { Author, BlogPost, Category, Tag } from "./types";

function assertUniqueSlugs(records: readonly { slug: string }[], label: string): void {
  const slugs = new Set<string>();

  for (const record of records) {
    if (slugs.has(record.slug)) {
      throw new Error(`Duplicate ${label} slug in mock data: ${record.slug}`);
    }
    slugs.add(record.slug);
  }
}

const editorialAuthor: Author = {
  id: "author-localezo-editorial",
  slug: "localezo-editorial",
  name: "Localezo Editorial Team",
  bio: "Demo author record for frontend review. Replace with an approved author profile before publishing.",
  avatar: "/images/authors/localezo-editorial.svg",
  website: null,
  isIndexed: false,
};

const categoryTimestamps = {
  createdAt: "2026-11-01T00:00:00.000Z",
  updatedAt: "2026-11-01T00:00:00.000Z",
} as const;

const businessServices: Category = {
  id: "category-business-services",
  slug: "business-services",
  name: "Business Services",
  description: "Example parent category demonstrating hierarchical taxonomy support.",
  parentId: null,
  metaTitle: null,
  metaDescription: null,
  isIndexed: false,
  ...categoryTimestamps,
  businessCategoryId: null,
};

const digitalMarketing: Category = {
  id: "category-digital-marketing",
  slug: "digital-marketing",
  name: "Digital Marketing",
  description: "Example child category for future guides about evaluating local marketing services.",
  parentId: businessServices.id,
  metaTitle: null,
  metaDescription: null,
  isIndexed: false,
  ...categoryTimestamps,
  businessCategoryId: null,
};

const graphicDesign: Category = {
  id: "category-graphic-design",
  slug: "graphic-design",
  name: "Graphic Design",
  description: "Example child category with no articles yet, used to verify non-indexable taxonomy nodes.",
  parentId: businessServices.id,
  metaTitle: null,
  metaDescription: null,
  isIndexed: false,
  ...categoryTimestamps,
  businessCategoryId: null,
};

const webDevelopment: Category = {
  id: "category-web-development",
  slug: "web-development",
  name: "Web Development",
  description: "Example child category with no articles yet, used to verify hierarchical relationships.",
  parentId: businessServices.id,
  metaTitle: null,
  metaDescription: null,
  isIndexed: false,
  ...categoryTimestamps,
  businessCategoryId: null,
};

const realEstate: Category = {
  id: "category-real-estate",
  slug: "real-estate",
  name: "Real Estate",
  description: "Example standalone category for future guides about local property research.",
  parentId: null,
  metaTitle: null,
  metaDescription: null,
  isIndexed: false,
  ...categoryTimestamps,
  businessCategoryId: null,
};

const homeServices: Category = {
  id: "category-home-services",
  slug: "home-services",
  name: "Home Services",
  description: "Example parent category demonstrating hierarchical taxonomy support.",
  parentId: null,
  metaTitle: null,
  metaDescription: null,
  isIndexed: false,
  ...categoryTimestamps,
  businessCategoryId: null,
};

const cctvServices: Category = {
  id: "category-cctv-services",
  slug: "cctv-services",
  name: "CCTV Services",
  description: "Example child category for future guides about planning and comparing CCTV systems.",
  parentId: homeServices.id,
  metaTitle: null,
  metaDescription: null,
  isIndexed: false,
  ...categoryTimestamps,
  businessCategoryId: null,
};

const interiorDesign: Category = {
  id: "category-interior-design",
  slug: "interior-design",
  name: "Interior Design",
  description: "Example child category with no articles yet, used to verify non-indexable taxonomy nodes.",
  parentId: homeServices.id,
  metaTitle: null,
  metaDescription: null,
  isIndexed: false,
  ...categoryTimestamps,
  businessCategoryId: null,
};

const plumbing: Category = {
  id: "category-plumbing",
  slug: "plumbing",
  name: "Plumbing",
  description: "Example child category with no articles yet, used to verify future category expansion.",
  parentId: homeServices.id,
  metaTitle: null,
  metaDescription: null,
  isIndexed: false,
  ...categoryTimestamps,
  businessCategoryId: null,
};

export const mockCategories: readonly Category[] = [
  businessServices,
  digitalMarketing,
  graphicDesign,
  webDevelopment,
  realEstate,
  homeServices,
  cctvServices,
  interiorDesign,
  plumbing,
];

export const mockAuthors: readonly Author[] = [editorialAuthor];

export const mockTags: readonly Tag[] = [
  { id: "tag-buying-guide", slug: "buying-guide", name: "Buying guide", isIndexed: false },
  { id: "tag-home-security", slug: "home-security", name: "Home security", isIndexed: false },
  { id: "tag-quotes", slug: "quotes", name: "Quotes", isIndexed: false },
  { id: "tag-evaluation", slug: "evaluation", name: "Evaluation", isIndexed: false },
  { id: "tag-services", slug: "services", name: "Services", isIndexed: false },
  { id: "tag-checklist", slug: "checklist", name: "Checklist", isIndexed: false },
  { id: "tag-research", slug: "research", name: "Research", isIndexed: false },
  { id: "tag-demo", slug: "demo", name: "Demo", isIndexed: false },
  { id: "tag-internal", slug: "internal", name: "Internal", isIndexed: false },
];

function estimateReadingMinutes(content: string): number {
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 220));
}

function createPost(post: Omit<BlogPost, "readingTimeMinutes">): BlogPost {
  return {
    ...post,
    readingTimeMinutes: estimateReadingMinutes(post.content),
  };
}

export const mockPosts: readonly BlogPost[] = [
  createPost({
    id: "post-compare-cctv-quotes",
    slug: "how-to-compare-cctv-installation-quotes",
    title: "How to Compare CCTV Installation Quotes",
    excerpt:
      "A practical framework for comparing scope, equipment, installation work, and support before choosing a provider.",
    content: [
      "Comparing CCTV quotes is easier when every provider responds to the same brief. Start by describing the areas you want to cover, whether you need indoor or outdoor cameras, and who will review the footage.",
      "## Start with the scope",
      "Ask each provider to confirm the number of cameras, recording duration, storage approach, and whether installation includes cabling and configuration.",
      "### Questions to ask",
      "- What is included in the quoted price?",
      "- Who owns the equipment after installation?",
      "- How is maintenance handled?",
      "## Compare like for like",
      "A lower price is not automatically a better outcome. Compare warranty terms, response times, and whether the system can be expanded later.",
      "### Before you decide",
      "Request the final quote in writing and confirm that any assumptions are documented. This makes it easier to evaluate each option without relying on vague promises.",
    ].join("\n\n"),
    metaTitle: "How to Compare CCTV Installation Quotes | Localezo Blog",
    metaDescription:
      "Use a clear checklist to compare CCTV installation quotes by scope, equipment, support, and long-term value.",
    canonicalUrl: null,
    ogImage: "/images/articles/cctv-guide.svg",
    publishedAt: "2026-11-01T09:00:00.000Z",
    updatedAt: "2026-11-01T09:00:00.000Z",
    isPublished: true,
    isIndexed: false,
    categoryId: cctvServices.id,
    authorId: editorialAuthor.id,
    tags: ["buying-guide", "home-security", "quotes"],
  }),
  createPost({
    id: "post-local-marketing-partner",
    slug: "what-to-check-before-hiring-a-local-marketing-partner",
    title: "What to Check Before Hiring a Local Marketing Partner",
    excerpt:
      "A short due-diligence checklist for evaluating reporting, scope, and communication before you sign an agreement.",
    content: [
      "A local marketing partner should be able to explain what they will do, how progress will be measured, and what you need to provide. Clear expectations help both sides work effectively.",
      "## Define the work",
      "Write down the outcome you want, such as a refreshed website, better local listings, or more consistent publishing. Ask how the proposed work connects to that outcome.",
      "### Useful questions",
      "- What deliverables will I receive?",
      "- How will progress be reported?",
      "- What is excluded from the monthly scope?",
      "## Review the reporting",
      "Ask for a sample report before you commit. A useful report should explain what changed, what was measured, and what happens next.",
      "### Final check",
      "Make sure the agreement describes communication, approvals, and access to any accounts or assets. Avoid relying on verbal-only promises.",
    ].join("\n\n"),
    metaTitle: "Hiring a Local Marketing Partner: What to Check | Localezo Blog",
    metaDescription:
      "Evaluate scope, reporting, and communication before hiring a local marketing partner.",
    canonicalUrl: null,
    ogImage: "/images/articles/local-quotes.svg",
    publishedAt: "2026-11-05T09:00:00.000Z",
    updatedAt: "2026-11-05T09:00:00.000Z",
    isPublished: true,
    isIndexed: false,
    categoryId: digitalMarketing.id,
    authorId: editorialAuthor.id,
    tags: ["evaluation", "services", "quotes"],
  }),
  createPost({
    id: "post-property-listings-checklist",
    slug: "a-practical-checklist-for-reviewing-property-listings",
    title: "A Practical Checklist for Reviewing Property Listings",
    excerpt:
      "A neutral checklist for comparing property descriptions, photographs, costs, and next steps.",
    content: [
      "Property listings can look similar at first glance. A consistent review process makes it easier to compare options without being swayed by presentation alone.",
      "## Read the full description",
      "Check the property type, location, size, and any stated conditions. If a detail matters to your decision and it is missing, ask before scheduling a viewing.",
      "### Compare the essentials",
      "- Total advertised cost and what it includes",
      "- Availability dates and access requirements",
      "- Any conditions attached to the listing",
      "## Review the images carefully",
      "Photographs should help you understand the space, not replace a proper viewing. Look for missing rooms, unclear angles, or details that need confirmation.",
      "### Next step",
      "Keep notes for each listing. Comparing notes side by side is more reliable than relying on memory after several viewings.",
    ].join("\n\n"),
    metaTitle: "Property Listing Checklist | Localezo Blog",
    metaDescription:
      "Use a practical checklist to compare property listings by description, images, costs, and next steps.",
    canonicalUrl: null,
    ogImage: "/images/articles/listing-checklist.svg",
    publishedAt: "2026-11-10T09:00:00.000Z",
    updatedAt: "2026-11-10T09:00:00.000Z",
    isPublished: true,
    isIndexed: false,
    categoryId: realEstate.id,
    authorId: editorialAuthor.id,
    tags: ["checklist", "research"],
  }),
  createPost({
    id: "post-demo-draft",
    slug: "demo-draft-do-not-publish",
    title: "Demo Draft: Internal Layout Notes",
    excerpt: "Demo-only draft record used to verify that unpublished content never appears publicly.",
    content: [
      "This record exists only to verify draft filtering in the repository layer. It must never appear in public pages, RSS, or the sitemap.",
    ].join("\n\n"),
    metaTitle: null,
    metaDescription: null,
    canonicalUrl: null,
    ogImage: null,
    publishedAt: null,
    updatedAt: "2026-11-10T09:00:00.000Z",
    isPublished: false,
    isIndexed: false,
    categoryId: interiorDesign.id,
    authorId: editorialAuthor.id,
    tags: ["demo", "internal"],
  }),
];

assertUniqueSlugs(mockCategories, "category");
assertUniqueSlugs(mockAuthors, "author");
assertUniqueSlugs(mockTags, "tag");
assertUniqueSlugs(mockPosts, "post");
