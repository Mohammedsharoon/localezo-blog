# Content data contract

This document defines the contract for real editorial content. It is **not** a database schema and does not create a database, CMS, or API.

## Migration flow

```text
DEMO DATA
    ↓
APPROVED REAL CONTENT
    ↓
INDEXABLE PRODUCTION CONTENT
```

- Demo records live in `src/lib/mock-data.ts` and are clearly labelled development content.
- Only repository modules under `src/lib/repositories/` read raw records.
- Pages and route handlers import facades such as `src/lib/posts.ts`, `src/lib/categories.ts`, `src/lib/authors.ts`, and `src/lib/tags.ts`.
- When a real source is connected, replace the repository implementation behind those facades. Page components should not need changes.
- Demo content must never become indexable. Real content becomes indexable only after editorial approval.

## Integration boundary

A future content source must preserve the current read behavior:

- published post lists exclude drafts
- public slugs resolve only published posts
- sitemap and RSS use published + indexable posts
- category lists expose only published posts through `getCategoryPosts`
- author lists expose only published posts through `getAuthorPosts`
- tags remain internal taxonomy with no public archive routes

## Required fields: Category

| Field | Type | Requirement |
| --- | --- | --- |
| `id` | `string` | Stable, unique identifier. |
| `slug` | `string` | Unique, stable URL slug. |
| `name` | `string` | Non-empty, human-readable name. |
| `description` | `string` | Meaningful, genuine description. |
| `parentId` | `string \| null` | `null` for a root category, otherwise an existing category `id`. |
| `metaTitle` | `string \| null` | Optional approved SEO title. |
| `metaDescription` | `string \| null` | Optional approved SEO description. |
| `isIndexed` | `boolean` | Explicit editorial decision; never inferred from creation. |
| `createdAt` | `string` | ISO 8601 date/time. |
| `updatedAt` | `string` | ISO 8601 date/time. |
| `businessCategoryId` | `string \| null` | Reserved for the future Localezo business taxonomy. Use `null` until approved. |

## Required fields: Author

| Field | Type | Requirement |
| --- | --- | --- |
| `id` | `string` | Stable, unique identifier. |
| `slug` | `string` | Unique, stable author URL slug. |
| `name` | `string` | Non-empty, real author or editorial team name. |
| `bio` | `string` | Meaningful, accurate bio. |
| `avatar` | `string \| null` | Approved image path, or `null` when unused. |
| `website` | `string \| null` | Approved URL, or `null` when unused. |
| `isIndexed` | `boolean` | Explicit editorial decision; requires real content and approval. |

## Required fields: BlogPost

| Field | Type | Requirement |
| --- | --- | --- |
| `id` | `string` | Stable, unique identifier. |
| `slug` | `string` | Unique, stable article URL slug. |
| `title` | `string` | Approved, non-empty title. |
| `excerpt` | `string` | Short, accurate summary. |
| `content` | `string` | Safe string content; no raw HTML injection. |
| `metaTitle` | `string \| null` | Optional approved SEO title; falls back to `title`. |
| `metaDescription` | `string \| null` | Optional approved SEO description; falls back to `excerpt`. |
| `canonicalUrl` | `string \| null` | Optional approved absolute canonical URL; falls back to site-configured article URL. |
| `ogImage` | `string \| null` | Optional approved social image; falls back to the configured default. |
| `publishedAt` | `string \| null` | ISO 8601 publication time; `null` for drafts. |
| `updatedAt` | `string` | ISO 8601 last meaningful revision time. |
| `isPublished` | `boolean` | Whether the article is publicly served. |
| `isIndexed` | `boolean` | Explicit indexing decision; never automatic. |
| `categoryId` | `string` | Existing category `id`; the single primary blog category. |
| `authorId` | `string` | Existing author `id`. |
| `tags` | `string[]` | Existing tag slugs; supporting subtopics only. |
| `readingTimeMinutes` | `number` | Positive reading-time estimate. |

## Required fields: Tag

| Field | Type | Requirement |
| --- | --- | --- |
| `id` | `string` | Stable, unique identifier. |
| `slug` | `string` | Unique, stable internal slug. |
| `name` | `string` | Non-empty, human-readable label. |
| `isIndexed` | `boolean` | Internal flag only; tags never create public archive routes or sitemap entries. |

## Validation requirements

A future importer or content source must enforce:

- unique `id` and `slug` values within each record type
- valid `categoryId` referencing an existing category
- valid `authorId` referencing an existing author
- valid `parentId` referencing an existing category or `null`
- valid tag slugs referencing existing tag records; no empty or duplicate tags
- valid publication state:
  - draft: `isPublished=false`, `isIndexed=false`
  - published: `isPublished=true`, approved content required
- valid indexing state: `isIndexed=true` only when `isPublished=true` and editorially approved
- valid ISO 8601 dates; published articles have both `publishedAt` and `updatedAt`
- no empty title
- no empty excerpt for published articles
- no empty content for published articles
- no raw HTML injection; article content must remain safely rendered

## Production content rules

A published article must have:

- approved title
- approved content
- valid author
- valid category
- unique slug
- `publishedAt`
- `updatedAt`
- SEO metadata where required
- approved image
- correct indexing decision

An article should **not** become indexable simply because it exists. `isPublished` and `isIndexed` are separate decisions.

## Category indexing rule

A category should become indexable only when it has:

- a meaningful category description
- a genuine editorial purpose
- sufficient useful published content
- unique search intent
- internal navigation value

The technical minimum in the current repository is one published, indexable article. Do not define an arbitrary article-count threshold; editorial usefulness decides readiness.

## Author production rule

An indexable author must have:

- a real, approved author profile
- a non-empty name
- a meaningful bio
- an approved avatar if used
- editorial responsibility for published articles
- at least one published article
- explicit `isIndexed=true`

The demo author remains `isIndexed=false` until an approved editorial author is available.
