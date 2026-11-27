import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { BlogCard } from "@/components/BlogCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CategoryCard } from "@/components/CategoryCard";
import { LocalezoCategoryLink } from "@/components/LocalezoCategoryLink";
import { SeoSchema } from "@/components/SeoSchema";
import { TableOfContents } from "@/components/TableOfContents";
import { getCategoryPosts } from "@/lib/categories";
import { getPostBySlug, getPublishedPosts, getRelatedPosts } from "@/lib/posts";
import {
  absoluteUrl,
  formatDate,
  getDataNotice,
  getLocalezoHref,
  isPubliclyIndexable,
  resolvePostImage,
  siteConfig,
} from "@/lib/site";
import type {
  BreadcrumbItem,
  JsonLdDocument,
  ResolvedBlogPost,
  TableOfContentsItem,
} from "@/lib/types";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

type ArticleBlock =
  | { readonly kind: "paragraph"; readonly text: string }
  | { readonly kind: "heading"; readonly level: 2 | 3; readonly text: string; readonly id: string }
  | { readonly kind: "list"; readonly items: readonly string[] };

function slugifyHeading(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parseArticleContent(content: string): readonly ArticleBlock[] {
  const blocks: ArticleBlock[] = [];
  let pendingList: string[] = [];

  const flushList = (): void => {
    if (pendingList.length > 0) {
      blocks.push({ kind: "list", items: [...pendingList] });
      pendingList = [];
    }
  };

  for (const rawSection of content.split(/\n\s*\n/)) {
    const section = rawSection.trim();
    if (!section) continue;

    if (section.startsWith("## ")) {
      flushList();
      const text = section.slice(3).trim();
      blocks.push({ kind: "heading", level: 2, text, id: slugifyHeading(text) });
      continue;
    }

    if (section.startsWith("### ")) {
      flushList();
      const text = section.slice(4).trim();
      blocks.push({ kind: "heading", level: 3, text, id: slugifyHeading(text) });
      continue;
    }

    const lines = section.split("\n").map((line) => line.trim());
    if (lines.every((line) => line.startsWith("- "))) {
      pendingList.push(...lines.map((line) => line.slice(2).trim()));
      continue;
    }

    flushList();
    blocks.push({ kind: "paragraph", text: lines.join(" ") });
  }

  flushList();
  return blocks;
}

function getCanonicalUrl(post: ResolvedBlogPost): string {
  return post.canonicalUrl ?? absoluteUrl(`/blog/${post.slug}`);
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Article not found" };
  }

  const canIndex = isPubliclyIndexable(post);
  const canonical = getCanonicalUrl(post);
  const imageUrl = absoluteUrl(resolvePostImage(post));

  return {
    title: { absolute: post.metaTitle ?? post.title },
    description: post.metaDescription ?? post.excerpt,
    alternates: { canonical },
    robots: { index: canIndex, follow: canIndex },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: post.title,
      description: post.excerpt,
      authors: [post.author.name],
      images: [{ url: imageUrl, width: 1200, height: 630, alt: post.title }],
      ...(post.publishedAt ? { publishedTime: post.publishedAt } : {}),
      modifiedTime: post.updatedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const blocks = parseArticleContent(post.content);
  const tocItems: readonly TableOfContentsItem[] = blocks
    .filter(
      (block): block is Extract<ArticleBlock, { kind: "heading" }> =>
        block.kind === "heading" && block.level === 2,
    )
    .map((block) => ({ id: block.id, label: block.text }));
  const showToc = tocItems.length > 1;

  const canonical = getCanonicalUrl(post);
  const canIndex = isPubliclyIndexable(post);
  const relatedPosts = getRelatedPosts(post.id, post.category.id);
  const localezoHref = getLocalezoHref();
  const isExternalLocalezoLink = localezoHref.startsWith("http");
  const dataNotice = getDataNotice();
  const imageUrl = resolvePostImage(post);
  const authorAvatar = post.author.avatar;
  const publishedAt = post.publishedAt;
  const showUpdated = post.updatedAt !== post.publishedAt;

  const breadcrumbItems: readonly BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: post.category.name, href: `/category/${post.category.slug}` },
    { label: post.title },
  ];

  const schema: JsonLdDocument = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": canonical,
        headline: post.title,
        description: post.excerpt,
        mainEntityOfPage: canonical,
        ...(publishedAt ? { datePublished: publishedAt } : {}),
        dateModified: post.updatedAt,
        author: { "@type": "Organization", name: post.author.name },
        publisher: { "@type": "Organization", name: siteConfig.name },
        image: [absoluteUrl(imageUrl)],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          ...(item.href ? { item: absoluteUrl(item.href) } : {}),
        })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <SeoSchema document={schema} />

      <Breadcrumbs items={breadcrumbItems} />

      {dataNotice ? (
        <p className="mock-notice mt-6 rounded-xl px-4 py-3 text-sm">{dataNotice}</p>
      ) : null}

      <header className="mx-auto mt-10 max-w-3xl text-center">
        <Link
          href={`/category/${post.category.slug}`}
          className="text-xs font-semibold uppercase tracking-wide text-accent hover:underline"
        >
          {post.category.name}
        </Link>
        <h1 className="mt-3 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">{post.excerpt}</p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 border-y border-line py-5 text-sm text-muted">
          <Link
            href={`/author/${post.author.slug}`}
            className="flex items-center gap-2 hover:text-ink hover:underline"
          >
            {authorAvatar ? (
              <Image
                src={authorAvatar}
                alt=""
                width={40}
                height={40}
                className="size-10 rounded-full border border-line"
              />
            ) : null}
            <span>{post.author.name}</span>
          </Link>
          {publishedAt ? (
            <span>
              Published <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
            </span>
          ) : null}
          {showUpdated ? (
            <span>
              Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
            </span>
          ) : null}
          <span>{post.readingTimeMinutes} min read</span>
          {!canIndex ? (
            <span className="rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
              Preview — not indexable
            </span>
          ) : null}
        </div>
      </header>

      <div className="mx-auto mt-10 max-w-3xl">
        <Image
          src={imageUrl}
          alt={`Editorial artwork for ${post.title}`}
          width={1200}
          height={630}
          sizes="(max-width: 768px) 100vw, 768px"
          className="aspect-[16/9] w-full rounded-2xl border border-line object-cover"
          priority
        />
      </div>

      <AdSlot slot="article-top" className="mx-auto mt-10 max-w-3xl" />

      <div
        className={`mx-auto mt-12 max-w-5xl ${
          showToc ? "grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]" : ""
        }`}
      >
        {showToc ? (
          <div className="lg:sticky lg:top-24 lg:self-start">
            <TableOfContents items={tocItems} />
          </div>
        ) : null}

        <div className="editorial-content mx-auto max-w-3xl text-base">
          {blocks.map((block, index) => {
            if (block.kind === "heading") {
              const Heading = block.level === 2 ? "h2" : "h3";
              return (
                <Heading key={`${block.id}-${index}`} id={block.id} className="scroll-mt-24">
                  {block.text}
                </Heading>
              );
            }

            if (block.kind === "list") {
              return (
                <ul key={`list-${index}`}>
                  {block.items.map((item, itemIndex) => (
                    <li key={`${itemIndex}-${item}`}>{item}</li>
                  ))}
                </ul>
              );
            }

            return <p key={`paragraph-${index}`}>{block.text}</p>;
          })}

          <AdSlot slot="article-inline" className="my-10" />
        </div>
      </div>

      <section aria-labelledby="related-category-heading" className="mx-auto mt-16 max-w-5xl">
        <h2 id="related-category-heading" className="text-2xl font-semibold tracking-tight">
          Related category
        </h2>
        <div className="mt-5">
          <CategoryCard
            category={post.category}
            postCount={getCategoryPosts(post.category.slug).length}
          />
        </div>
      </section>

      <section aria-labelledby="related-articles-heading" className="mx-auto mt-14 max-w-5xl">
        <h2 id="related-articles-heading" className="text-2xl font-semibold tracking-tight">
          Related articles
        </h2>
        {relatedPosts.length > 0 ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {relatedPosts.map((relatedPost) => (
              <BlogCard key={relatedPost.id} post={relatedPost} />
            ))}
          </div>
        ) : (
          <p className="mt-5 leading-7 text-muted">
            More approved articles in this category will appear here when available.
          </p>
        )}
      </section>

      <section
        aria-labelledby="localezo-cta-heading"
        className="mx-auto mt-14 max-w-5xl rounded-3xl border border-line bg-surface p-6 sm:p-8"
      >
        <h2 id="localezo-cta-heading" className="text-xl font-semibold tracking-tight">
          Continue your local business research
        </h2>
        <p className="mt-2 leading-7 text-muted">
          Explore Localezo when you are ready to compare local options and business categories.
        </p>
        {isExternalLocalezoLink ? (
          <a
            href={localezoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white"
          >
            Explore Localezo
          </a>
        ) : (
          <Link
            href={localezoHref}
            className="mt-5 inline-flex rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white"
          >
            Learn about Localezo
          </Link>
        )}
        <LocalezoCategoryLink
          businessCategoryId={post.category.businessCategoryId}
          className="mt-3 block text-sm font-semibold text-accent hover:underline"
        >
          View this category on Localezo
        </LocalezoCategoryLink>
      </section>

      <AdSlot slot="article-bottom" className="mx-auto mt-10 max-w-5xl" />
    </article>
  );
}
