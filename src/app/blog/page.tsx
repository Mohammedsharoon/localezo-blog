import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { getCategories, getCategoryPosts } from "@/lib/categories";
import { getPublishedPosts } from "@/lib/posts";
import { getDataNotice, resolvePostImage, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Guides, checklists, and comparisons from the Localezo editorial team.",
  alternates: { canonical: "/blog" },
  robots: { index: siteConfig.allowIndexing, follow: siteConfig.allowIndexing },
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: "Localezo Blog",
    description: "Guides, checklists, and comparisons from the Localezo editorial team.",
    images: [
      {
        url: siteConfig.defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Localezo Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Localezo Blog",
    description: "Guides, checklists, and comparisons from the Localezo editorial team.",
    images: [siteConfig.defaultOgImage],
  },
};

export default function BlogPage() {
  const dataNotice = getDataNotice();
  const posts = getPublishedPosts();
  const featuredPost = posts[0];
  const categories = getCategories();
  const remainingPosts = posts.filter((post) => post.id !== featuredPost?.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">Editorial</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Localezo Blog</h1>
        <p className="mt-4 max-w-2xl leading-8 text-muted">
          Research-focused articles for people comparing local services and business options.
        </p>
      </header>

      {dataNotice ? (
        <p className="mock-notice mt-8 rounded-xl px-4 py-3 text-sm">{dataNotice}</p>
      ) : null}

      <nav aria-label="Blog category navigation" className="mt-8 flex flex-wrap gap-2">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/category/${category.slug}`}
            className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted hover:border-accent hover:text-ink"
          >
            {category.name}
            <span className="ml-2 text-xs text-accent">{getCategoryPosts(category.slug).length}</span>
          </Link>
        ))}
      </nav>

      {featuredPost ? (
        <section aria-labelledby="blog-featured-heading" className="mt-12">
          <h2 id="blog-featured-heading" className="sr-only">
            Featured article
          </h2>
          <article className="grid overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-2">
            <Link href={`/blog/${featuredPost.slug}`} tabIndex={-1} aria-hidden="true">
              <Image
                src={resolvePostImage(featuredPost)}
                alt=""
                width={1200}
                height={630}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover"
                priority
              />
            </Link>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <Link
                href={`/category/${featuredPost.category.slug}`}
                className="text-xs font-semibold uppercase tracking-wide text-accent hover:underline"
              >
                {featuredPost.category.name}
              </Link>
              <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
                <Link href={`/blog/${featuredPost.slug}`} className="hover:underline">
                  {featuredPost.title}
                </Link>
              </h3>
              <p className="mt-4 leading-7 text-muted">{featuredPost.excerpt}</p>
            </div>
          </article>
        </section>
      ) : null}

      <section aria-labelledby="all-articles-heading" className="mt-14">
        <h2 id="all-articles-heading" className="text-2xl font-semibold tracking-tight">
          All articles
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {remainingPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
