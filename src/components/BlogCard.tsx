import Image from "next/image";
import Link from "next/link";
import { formatDate, resolvePostImage } from "@/lib/site";
import type { ResolvedBlogPost } from "@/lib/types";

interface BlogCardProps {
  post: ResolvedBlogPost;
  priority?: boolean;
}

export function BlogCard({ post, priority = false }: BlogCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <Link href={`/blog/${post.slug}`} className="block" tabIndex={-1} aria-hidden="true">
        <Image
          src={resolvePostImage(post)}
          alt=""
          width={1200}
          height={630}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          priority={priority}
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link
          href={`/category/${post.category.slug}`}
          className="text-xs font-semibold uppercase tracking-wide text-accent hover:underline"
        >
          {post.category.name}
        </Link>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">
          <Link href={`/blog/${post.slug}`} className="hover:underline">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-7 text-muted">{post.excerpt}</p>
        <div className="mt-auto flex items-center gap-2 pt-5 text-xs text-muted">
          {post.publishedAt ? (
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          ) : (
            <span>Date pending</span>
          )}
          <span aria-hidden="true">·</span>
          <span>{post.readingTimeMinutes} min read</span>
        </div>
      </div>
    </article>
  );
}
