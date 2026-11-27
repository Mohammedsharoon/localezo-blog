import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/BlogCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getAuthorBySlug, getAuthorPosts, getAuthors, isAuthorIndexable } from "@/lib/authors";
import { absoluteUrl, getDataNotice, siteConfig } from "@/lib/site";

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getAuthors().map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    return { title: "Author not found" };
  }

  const canIndex = isAuthorIndexable(author) && siteConfig.allowIndexing;
  const canonical = absoluteUrl(`/author/${author.slug}`);

  return {
    title: author.name,
    description: author.bio,
    alternates: { canonical },
    robots: { index: canIndex, follow: canIndex },
    openGraph: {
      type: "profile",
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: `${author.name} | Localezo Blog`,
      description: author.bio,
      images: [
        {
          url: siteConfig.defaultOgImage,
          width: 1200,
          height: 630,
          alt: author.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${author.name} | Localezo Blog`,
      description: author.bio,
      images: [siteConfig.defaultOgImage],
    },
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const posts = getAuthorPosts(author.slug);
  const canIndex = isAuthorIndexable(author) && siteConfig.allowIndexing;
  const dataNotice = getDataNotice();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: author.name }]} />

      {dataNotice ? (
        <p className="mock-notice mt-6 rounded-xl px-4 py-3 text-sm">{dataNotice}</p>
      ) : null}

      <header className="mt-10 flex flex-col gap-6 border-b border-line pb-10 sm:flex-row sm:items-center">
        {author.avatar ? (
          <Image
            src={author.avatar}
            alt=""
            width={72}
            height={72}
            className="h-[72px] w-[72px] rounded-full border border-line"
          />
        ) : null}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Author</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{author.name}</h1>
          <p className="mt-4 max-w-2xl leading-8 text-muted">{author.bio}</p>
          <p className="mt-4 text-sm text-muted">
            {posts.length} published article{posts.length === 1 ? "" : "s"}
          </p>
          {!canIndex ? (
            <p className="mt-4 inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
              Preview — author profile is not indexable
            </p>
          ) : null}
        </div>
      </header>

      <section aria-labelledby="author-articles-heading" className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="author-articles-heading" className="text-2xl font-semibold tracking-tight">
            Articles by {author.name}
          </h2>
          <Link href="/blog" className="text-sm font-medium text-accent hover:underline">
            All articles
          </Link>
        </div>

        {posts.length > 0 ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="mt-6 leading-7 text-muted">
            No published articles are assigned to this author yet.
          </p>
        )}
      </section>
    </div>
  );
}
