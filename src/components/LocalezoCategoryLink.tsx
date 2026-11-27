import Link from "next/link";
import type { ReactNode } from "react";
import { getLocalezoCategoryHref } from "@/lib/localezo";

interface LocalezoCategoryLinkProps {
  /** Reference to an approved Localezo business category. */
  businessCategoryId: string | null;
  children: ReactNode;
  className?: string;
}

/**
 * Contextual, crawlable internal link to a future Localezo business category
 * page. It renders nothing until an approved internal path is configured, so no
 * placeholder, invented destination, or external redirect is exposed.
 */
export function LocalezoCategoryLink({
  businessCategoryId,
  children,
  className,
}: LocalezoCategoryLinkProps) {
  const href = getLocalezoCategoryHref(businessCategoryId);

  if (!href) return null;

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
