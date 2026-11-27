import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { BlogCard } from "@/components/BlogCard";
import { CategoryCard } from "@/components/CategoryCard";
import { getCategories, getCategoryPosts } from "@/lib/categories";
import { getLatestPosts } from "@/lib/posts";
import { getDataNotice, getLocalezoHref, resolvePostImage, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.name },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  robots: { index: siteConfig.allowIndexing, follow: siteConfig.allowIndexing },
};

export default function HomePage() {
  const dataNotice = getDataNotice();
  const posts = getLatestPosts(4);
  const featuredPost = posts[0];
  const latestPosts = posts.slice(1);
  const categories = getCategories();
  const localezoHref = getLocalezoHref();
  const isExternalLocalezoLink = localezoHref.startsWith("http");

  return (
    <div>
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Localezo editorial
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Clearer research for local business decisions.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              Practical guides, checklists, and comparisons designed to help readers evaluate local
              services with confidence.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/blog"
                className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                Read the blog
              </Link>
              {isExternalLocalezoLink ? (
                <a
                  href={localezoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-5 py-3 text-sm font-semibold hover:border-accent"
                >
                  Explore Localezo
                </a>
              ) : (
                <Link
                  href={localezoHref}
                  className="rounded-full border border-line px-5 py-3 text-sm font-semibold hover:border-accent"
                >
                  Explore Localezo
                </Link>
              )}
            </div>
          </div>

          <div className="relative min-h-64 overflow-hidden rounded-3xl border border-line bg-accent-soft">
            <Image
              src="/images/og/default.svg"
              alt="Abstract editorial artwork representing the Localezo Blog"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {dataNotice ? (
          <p className="mock-notice mt-8 rounded-xl px-4 py-3 text-sm">{dataNotice}</p>
        ) : null}
        <AdSlot slot="home-inline" className="mt-8" />

        {featuredPost ? (
          <section aria-labelledby="featured-heading" className="py-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">Featured</p>
                <h2 id="featured-heading" className="mt-2 text-2xl font-semibold tracking-tight">
                  Start here
                </h2>
              </div>
              <Link href="/blog" className="text-sm font-medium text-accent hover:underline">
                All articles
              </Link>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-stretch">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group overflow-hidden rounded-2xl border border-line bg-surface"
              >
                <Image
                  src={resolvePostImage(featuredPost)}
                  alt=""
                  width={1200}
                  height={630}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="aspect-[16/9] w-full object-cover"
                  priority
                />
              </Link>
              <div className="flex flex-col justify-center rounded-2xl border border-line bg-surface p-6">
                <Link
                  href={`/category/${featuredPost.category.slug}`}
                  className="text-xs font-semibold uppercase tracking-wide text-accent hover:underline"
                >
                  {featuredPost.category.name}
                </Link>
                <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight">
                  <Link href={`/blog/${featuredPost.slug}`} className="hover:underline">
                    {featuredPost.title}
                  </Link>
                </h3>
                <p className="mt-4 leading-7 text-muted">{featuredPost.excerpt}</p>
              </div>
            </div>
          </section>
        ) : null}

        <section id="categories" aria-labelledby="categories-heading" className="scroll-mt-24 py-14">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Taxonomy</p>
          <h2 id="categories-heading" className="mt-2 text-2xl font-semibold tracking-tight">
            Example categories
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted">
            This small example taxonomy uses parent IDs so it can grow without changing URLs.
            Indexing is enabled only after a category has useful editorial content.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                postCount={getCategoryPosts(category.slug).length}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="latest-heading" className="py-14">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Latest</p>
          <h2 id="latest-heading" className="mt-2 text-2xl font-semibold tracking-tight">
            Recent articles
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </section>

        <section aria-labelledby="cta-heading" className="mb-16 rounded-3xl bg-ink px-6 py-12 text-white sm:px-10">
          <h2 id="cta-heading" className="max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
            Discover local businesses on Localezo.
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-white/70">
            Use the blog for research, then move to Localezo when you are ready to compare local
            options.
          </p>
          {isExternalLocalezoLink ? (
            <a
              href={localezoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink"
            >
              Go to Localezo
            </a>
          ) : (
            <Link
              href={localezoHref}
              className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink"
            >
              Learn about Localezo
            </Link>
          )}
        </section>
      </div>
    </div>
  );
}
