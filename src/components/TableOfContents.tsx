import type { TableOfContentsItem } from "@/lib/types";

interface TableOfContentsProps {
  items: readonly TableOfContentsItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  return (
    <nav aria-label="Table of contents" className="rounded-2xl border border-line bg-surface p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">On this page</p>
      {items.length > 0 ? (
        <ol className="mt-3 space-y-2 text-sm text-muted">
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="hover:text-ink hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-3 text-sm leading-7 text-muted">
          Section links will appear here when the approved article has headings.
        </p>
      )}
    </nav>
  );
}
