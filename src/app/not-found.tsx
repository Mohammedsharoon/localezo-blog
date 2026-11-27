import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
        The page you requested is not available. You can return to the homepage or browse the blog.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
        >
          Go home
        </Link>
        <Link
          href="/blog"
          className="rounded-full border border-line px-5 py-3 text-sm font-semibold hover:border-accent"
        >
          Browse articles
        </Link>
        <Link
          href="/#categories"
          className="rounded-full border border-line px-5 py-3 text-sm font-semibold hover:border-accent"
        >
          View categories
        </Link>
      </div>
    </div>
  );
}
