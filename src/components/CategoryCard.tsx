import Link from "next/link";
import type { Category } from "@/lib/types";

interface CategoryCardProps {
  category: Category;
  postCount: number;
}

export function CategoryCard({ category, postCount }: CategoryCardProps) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent">
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className="flex size-10 items-center justify-center rounded-xl bg-accent-soft text-sm font-semibold text-accent"
        >
          {category.name.slice(0, 1)}
        </span>
        <span className="text-xs text-muted">
          {postCount === 0 ? "Preview" : `${postCount} article${postCount === 1 ? "" : "s"}`}
        </span>
      </div>
      <h3 className="mt-4 text-base font-semibold tracking-tight">
        <Link href={`/category/${category.slug}`} className="hover:underline">
          {category.name}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-7 text-muted">{category.description}</p>
    </article>
  );
}
