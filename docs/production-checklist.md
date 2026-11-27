# Production checklist

Use this checklist before and after deploying the blog. Keep indexing disabled until real, approved content is ready.

## Deployment readiness

- [ ] Production domain configured
- [ ] HTTPS active
- [ ] Environment variables configured
- [ ] Canonicals verified
- [ ] robots.txt verified
- [ ] sitemap.xml verified
- [ ] RSS verified
- [ ] JSON-LD verified
- [ ] 404 verified
- [ ] Mobile layout verified
- [ ] Production build passed
- [ ] No demo content accidentally indexable
- [ ] Google Search Console connected
- [ ] Sitemap submitted
- [ ] Real content published
- [ ] AdSense preparation reviewed

## Notes

- `NEXT_PUBLIC_SITE_URL` is required for builds and must use HTTPS in production.
- `NEXT_PUBLIC_ALLOW_INDEXING` must remain `false` until real content is approved.
- Demos, drafts, noindex articles, noindex categories, noindex authors, and tags must stay out of sitemap and RSS.
- Robots.txt is advisory only and is not an access-control mechanism.
- Do not invent Localezo URLs, business category IDs, reviews, statistics, or authors.
