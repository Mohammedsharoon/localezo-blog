# Deployment guide

This project is a standard Next.js 16 App Router application. No hosting provider is assumed. Deploy it on any platform that can run a Node.js build and serve the Next.js production server or its generated output.

## 1. Required environment variables

Copy `.env.example` to `.env.local` locally, and configure the same values in the hosting environment.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Public canonical origin of the blog, e.g. `https://<your-blog-domain>`. No trailing slash. Used for canonical URLs, Open Graph, sitemap, robots, and RSS. |
| `NEXT_PUBLIC_LOCALEZO_URL` | No | Public origin of the main Localezo site used by general CTAs. Leave empty until a real URL is approved. Never invent a URL. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | No | Defaults to `false`. Set to `true` only when real, approved content is ready for search engines. |

The build fails fast if `NEXT_PUBLIC_SITE_URL` is missing. This is intentional: it prevents localhost or placeholder domains from appearing in production metadata.

No secrets are used by this project. Do not add API keys, credentials, or private tokens here.

## 2. Local production build

```bash
cp .env.example .env.local
# Edit .env.local and set real values.

npm install
npm.cmd run lint
npm.cmd run build
npm.cmd run start
```

On non-Windows shells, use `npm run lint`, `npm run build`, and `npm run start`.

Verify locally at `http://localhost:3000` only as a development check. Production metadata must use `NEXT_PUBLIC_SITE_URL`, never the local address.

## 3. Deployment steps

1. Confirm the production domain and HTTPS certificate are ready.
2. Set `NEXT_PUBLIC_SITE_URL` in the hosting environment.
3. Set `NEXT_PUBLIC_LOCALEZO_URL` only if a real Localezo origin is approved.
4. Leave `NEXT_PUBLIC_ALLOW_INDEXING=false` until real content is approved.
5. Run `npm.cmd run lint`.
6. Run `npm.cmd run build`.
7. Deploy the build output according to the hosting platform.
8. Start or serve the production app.
9. Complete the post-deployment verification below.
10. Only then consider enabling indexing.

Do not modify deployment configuration files to hardcode domains.

## 4. Domain configuration requirements

- The blog must have its own stable public hostname.
- `NEXT_PUBLIC_SITE_URL` must match the canonical hostname visitors and search engines use.
- Choose one canonical form: HTTPS, correct subdomain, no trailing slash.
- Avoid serving the same content from multiple hostnames without redirects.
- Do not point demo, staging, and production environments at the same indexed hostname.

## 5. DNS requirements

DNS must resolve the public hostname to the hosting platform before launch.

Typical records:

- `A` record pointing to a platform-provided IPv4 address, or
- `AAAA` record pointing to a platform-provided IPv6 address, or
- `CNAME` record pointing to a platform-provided hostname.

Use the exact values supplied by the hosting platform. This project does not prescribe provider-specific DNS values.

## 6. SSL/HTTPS requirement

- HTTPS must be active before indexing is enabled.
- HTTP should redirect to HTTPS.
- The certificate must cover the exact canonical hostname.
- `NEXT_PUBLIC_SITE_URL` must begin with `https://` in production.

Avoid mixed content. All canonical, Open Graph, sitemap, robots, and RSS URLs should use HTTPS.

## 7. Post-deployment verification

Check these URLs on the deployed domain:

```text
/
/blog
/about
/contact
/privacy-policy
/terms
/blog/[valid-slug]
/category/[valid-slug]
/author/[valid-slug]
/robots.txt
/sitemap.xml
/feed.xml
```

Confirm:

- pages return `200`
- invalid article, category, and author slugs return `404`
- draft content cannot be accessed
- no `localhost` appears in canonicals, Open Graph, sitemap, robots, or RSS
- canonical URLs use the production domain
- `robots.txt` contains the production sitemap URL
- sitemap contains no drafts, noindex content, tags, admin, or API URLs
- RSS contains only published + indexable articles
- JSON-LD is present on article, category, and applicable content routes
- no fake business or review content is present

## 8. Google Search Console setup

1. Add the production property for the blog domain.
2. Verify ownership using the method supported by the hosting environment.
3. Confirm Google can fetch the homepage and key content routes.
4. Use URL Inspection on the homepage and one article.
5. Check that canonical URLs shown by Google match `NEXT_PUBLIC_SITE_URL`.

Do not submit staging or localhost URLs.

## 9. Sitemap submission

1. Open Google Search Console for the production property.
2. Go to Sitemaps.
3. Submit `sitemap.xml`.
4. Confirm the sitemap is read successfully.
5. Recheck after real content is published.

The sitemap is empty while indexing is disabled or while no content is indexable. That is expected during the demo phase.

## 10. Indexing activation

Indexing is controlled by two layers:

- global: `NEXT_PUBLIC_ALLOW_INDEXING=true`
- per record: `isPublished=true` and `isIndexed=true` on approved articles, categories, and authors

Keep `NEXT_PUBLIC_ALLOW_INDEXING=false` until real, approved content exists. Then:

1. Set `NEXT_PUBLIC_ALLOW_INDEXING=true`.
2. Rebuild and redeploy.
3. Verify `robots.txt` now allows public crawling.
4. Verify sitemap contains only approved content.
5. Verify RSS contains only approved articles.
6. Spot-check robots meta tags and canonicals.

Do not enable indexing globally to “test” demo content.

## 11. Rollback and basic recovery

If a deployment fails:

1. Redeploy the previous known-good build or git revision.
2. Restore the previous environment values.
3. Recheck `/`, `/robots.txt`, `/sitemap.xml`, and `/feed.xml`.

If indexing was enabled accidentally:

1. Set `NEXT_PUBLIC_ALLOW_INDEXING=false`.
2. Rebuild and redeploy.
3. Confirm `robots.txt` disallows crawling.
4. Confirm sitemap is empty or filtered.
5. Use Google Search Console removal tools only if specific URLs were indexed incorrectly.

If a bad canonical domain was deployed:

1. Correct `NEXT_PUBLIC_SITE_URL`.
2. Rebuild and redeploy.
3. Verify canonicals, Open Graph, sitemap, robots, and RSS.
4. Request reindexing for affected URLs if needed.
