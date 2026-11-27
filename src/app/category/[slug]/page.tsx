import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/BlogCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CategoryCard } from "@/components/CategoryCard";
import { SeoSchema } from "@/components/SeoSchema";
import {
  getCategories,
  getCategoryById,
  getCategoryBySlug,
  getCategoryPosts,
  getChildCategories,
  isCategoryIndexable,
} from "@/lib/categories";
import { absoluteUrl, getDataNotice, siteConfig } from "@/lib/site";
import type { BreadcrumbItem, JsonLdDocument } from "@/lib/types";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getCategories().map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return { title: "Category not found" };
  }

  const canIndex = isCategoryIndexable(category) && siteConfig.allowIndexing;
  const canonical = absoluteUrl(`/category/${category.slug}`);
  const title = category.metaTitle ?? `${category.name} — Blog Category`;
  const description = category.metaDescription ?? category.description;

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: canIndex, follow: canIndex },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: `${category.name} | Localezo Blog`,
      description,
      images: [
        {
          url: siteConfig.defaultOgImage,
          width: 1200,
          height: 630,
          alt: category.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.name} | Localezo Blog`,
      description,
      images: [siteConfig.defaultOgImage],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const posts = getCategoryPosts(category.slug);
  const childCategories = getChildCategories(category.id);
  const parentCategory = category.parentId ? getCategoryById(category.parentId) : undefined;
  const canIndex = isCategoryIndexable(category) && siteConfig.allowIndexing;
  const canonical = absoluteUrl(`/category/${category.slug}`);
  const dataNotice = getDataNotice();

  const breadcrumbItems: readonly BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Categories", href: "/#categories" },
    ...(parentCategory
      ? [{ label: parentCategory.name, href: `/category/${parentCategory.slug}` }]
      : []),
    { label: category.name },
  ];

  const schema: JsonLdDocument = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": canonical,
        name: category.name,
        description: category.description,
        mainEntityOfPage: canonical,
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
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <SeoSchema document={schema} />

      <Breadcrumbs items={breadcrumbItems} />

      {dataNotice ? (
        <p className="mock-notice mt-6 rounded-xl px-4 py-3 text-sm">{dataNotice}</p>
      ) : null}

      <header className="mt-10 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">Category</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{category.name}</h1>
        <p className="mt-4 text-lg leading-8 text-muted">{category.description}</p>
        <p className="mt-4 text-sm text-muted">
          {posts.length} published article{posts.length === 1 ? "" : "s"}
        </p>
        {!canIndex ? (
          <p className="mt-5 inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs text-accent">
            Preview — not indexable until useful content is approved
          </p>
        ) : null}
      </header>

      {childCategories.length > 0 ? (
        <section aria-labelledby="child-categories-heading" className="mt-12">
          <h2 id="child-categories-heading" className="text-2xl font-semibold tracking-tight">
            Subcategories
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {childCategories.map((childCategory) => (
              <CategoryCard
                key={childCategory.id}
                category={childCategory}
                postCount={getCategoryPosts(childCategory.slug).length}
              />
            ))}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="category-articles-heading" className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="category-articles-heading" className="text-2xl font-semibold tracking-tight">
            Articles in {category.name}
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
          <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
            <p className="leading-7 text-muted">
              No approved articles are assigned to this category yet.
            </p>
            <Link
              href="/blog"
              className="mt-3 inline-block text-sm font-semibold text-accent hover:underline"
            >
              Browse all articles
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
