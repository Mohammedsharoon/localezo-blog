# Localezo category mapping contract

This document defines how blog taxonomy may connect to the future Localezo business directory. No business directory, business records, reviews, or external API is implemented here.

## Mapping flow

```text
Blog Category
    ↓
Category.businessCategoryId
    ↓
Localezo Business Category
    ↓
Approved internal URL
```

`BlogPost.categoryId` remains the single primary blog category. `Category.businessCategoryId` is reserved for the future Localezo relationship. Future business-category relationships may be many-to-many, but that complexity is not introduced now.

## Current mapping status

| Blog Category | businessCategoryId | Localezo URL | Status |
| --- | --- | --- | --- |
| CCTV Services | TBD | TBD | Pending |
| Digital Marketing | TBD | TBD | Pending |
| Printing Services | TBD | TBD | Pending — planned category, not yet in demo taxonomy |
| Real Estate | TBD | TBD | Pending |

All other current demo categories are also pending. `TBD` means no approved value exists yet.

## Rules

- Do not invent Localezo business category IDs.
- Do not invent Localezo URLs.
- Do not create fake business listings or reviews.
- Do not add external redirects.
- Do not change `/blog/[slug]`, `/category/[slug]`, or `/author/[slug]`.
- Do not introduce `/tag/[slug]`.

## Link behavior

`src/lib/localezo.ts` holds an intentionally empty map of approved internal paths.

```text
No approved URL
    ↓
No CTA link

Approved URL
    ↓
Normal internal link
```

`LocalezoCategoryLink` renders nothing until an approved internal path exists. When configured, it uses `next/link` as a normal crawlable internal link. External URLs, protocol-relative URLs, and placeholder paths are rejected.

## Approval process

1. Confirm the real Localezo business category ID with the directory owner.
2. Confirm the approved internal destination path on this site.
3. Add the pair to the approved-path map in `src/lib/localezo.ts`.
4. Set the matching `Category.businessCategoryId`.
5. Verify the CTA renders only where contextually useful.
6. Confirm no fake business or review content is introduced.

Until steps 1–2 are complete, every row remains `TBD`.
