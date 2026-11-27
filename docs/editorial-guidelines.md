# Editorial guidelines

These rules keep Localezo Blog useful, accurate, and safe for real content.

## A. Article quality standard

- Answer a real reader question with practical, specific guidance.
- Be original. Do not rewrite another article with minor wording changes.
- Prefer observable checks, clear steps, and examples over unsupported claims.
- Do not invent facts, statistics, reviews, testimonials, or business details.
- Choose one editorial intent before drafting:
  - Informational
  - Commercial Investigation
  - Local Discovery
  - Transactional
- Search intent is editorial judgment. Do not add search-volume, difficulty, or ranking fields.

## B. Category selection rules

- Every article has exactly one primary blog category (`BlogPost.categoryId`).
- Use the existing small taxonomy first:
  - Business Services → Digital Marketing, Graphic Design, Web Development
  - Home Services → CCTV Services, Interior Design, Plumbing
  - Real Estate
- Choose the child category when the topic is specific; use the parent only when no child fits.
- Do not create a category for every keyword or planned article.
- Proposed new categories require editorial approval and a real, useful description.

## C. When a category should become indexable

A category becomes indexable only when all are true:

1. `isIndexed` is explicitly set to `true`.
2. It has genuine, useful published content; the technical minimum is one published, indexable article.
3. Its description is meaningful and unique.
4. It has a genuine editorial purpose and unique search intent.
5. Its parent/child placement adds internal navigation value.
6. It is not empty, duplicate, or a doorway page.

Do not apply an arbitrary article-count threshold. Editorial usefulness decides readiness.
Never flip `isIndexed` automatically just because a category record exists.

## D. Internal linking rules

Link only where the anchor text and destination genuinely help the reader:

1. A relevant parent or related article, if one exists.
2. The article's primary category.
3. A related article chosen from the same category or shared tags.
4. A Localezo business category only when an approved URL exists.

Do not add a fixed number of links per article. Do not add links only to manipulate search rankings.

## E. Localezo CTA rules

- Use `LocalezoCategoryLink` with an approved `businessCategoryId`.
- If no approved internal path is configured, the component renders nothing.
- Approved destinations must be internal paths on this site.
- Do not invent business category IDs or URLs.
- Do not add external redirects or `target="_blank"` behavior to this component.

## F. Title writing rules

- Make the title accurate, specific, and readable.
- Lead with the topic the reader came for.
- Add a location only when it is genuinely relevant.
- Avoid clickbait, exaggerated claims, and repeated keywords.
- The `<title>` may use `metaTitle`; otherwise it falls back to the article title.

## G. Meta description rules

- Write a short, accurate summary of the article.
- Describe the reader benefit without overpromising.
- Do not repeat the title verbatim.
- Do not stuff keywords, prices, offers, or statistics that are not in the article.
- `metaDescription` falls back to the excerpt when absent.

## H. Image or OG image requirements

- Use approved, licensed, or original imagery only.
- OG images should be prepared for a 1200×630 landscape layout.
- Use meaningful alt text for informative images.
- Use `alt=""` for decorative images such as author avatars.
- Do not use generated logos or invented brand assets.
- `ogImage` falls back to the configured default editorial image when absent.

## I. Author requirements

- Use a real, approved author or editorial team profile.
- The name and bio must identify a real, accountable author or team.
- The author must have editorial responsibility for published articles.
- Approved avatars and websites are optional.
- An author becomes indexable only with published articles and explicit `isIndexed=true`.
- The demo author remains `isIndexed=false` until an approved editorial profile exists.
- Do not create fake personas or additional demo authors.

## J. Updated article rules

- Update an article when its guidance becomes incomplete, outdated, or inaccurate.
- Keep `publishedAt` as the original publication date.
- Change `updatedAt` only for meaningful revisions.
- Re-check links, SEO fields, and indexing state after a material update.

## K. Draft vs published vs indexable states

| State | `isPublished` | `isIndexed` | Public page | Sitemap / RSS | Robots |
| --- | --- | --- | --- | --- | --- |
| Draft | `false` | `false` | No | No | Not publicly served |
| Published, noindex | `true` | `false` | Yes | No | `noindex` |
| Published, indexable | `true` | `true` | Yes | Yes | `index` when global indexing is enabled |

Global indexing still requires `NEXT_PUBLIC_ALLOW_INDEXING=true`. Categories and authors also need their own `isIndexed=true` plus real qualifying content.
An article does not become indexable simply because it exists; indexing is a separate editorial decision.

## L. Things editors must not do

- Keyword stuffing
- Fake statistics, reviews, testimonials, or businesses
- Duplicate or lightly rewritten articles
- Doorway pages
- Mass-generated thin category or tag pages
- Artificial internal link networks
- Misleading titles or meta descriptions
- Invented Localezo URLs or fake business category IDs
- Search-volume, difficulty, or ranking-potential claims
- Publishing draft or unapproved editorial content
