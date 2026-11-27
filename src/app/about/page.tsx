import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "About",
  description: "Learn what the Localezo Blog is being built to provide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <header className="mt-10">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">About Localezo Blog</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          A research-focused editorial resource for people discovering and comparing local
          businesses.
        </p>
      </header>

      <div className="mt-10 space-y-6 leading-8 text-muted">
        <p>
          Localezo Blog will publish practical guides, checklists, and comparisons that help readers
          make clearer local business decisions. Articles will be written manually and organized by
          topic so related guidance can be found naturally.
        </p>
        <h2 className="pt-2 text-2xl font-semibold tracking-tight text-ink">What this site will cover</h2>
        <p>
          The editorial structure is designed to scale across many local business categories while
          keeping category pages useful. A category page will be treated as indexable only when it
          contains enough genuine guidance to help a reader.
        </p>
        <p>
          This phase contains sample layout content only. Approved articles, author profiles, and
          policy text should replace it before launch.
        </p>
        <Link href="/blog" className="inline-flex text-sm font-semibold text-accent hover:underline">
          Browse the blog
        </Link>
      </div>
    </div>
  );
}
