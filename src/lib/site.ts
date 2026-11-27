import type { Metadata } from "next";

const SITE_URL_ENV = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const LOCALEZO_URL_ENV = process.env.NEXT_PUBLIC_LOCALEZO_URL?.trim();

if (!SITE_URL_ENV) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL is required. Copy .env.example to .env.local and set the public site URL before building.",
  );
}

function parseHttpUrl(value: string, label: string): string {
  try {
    const parsed = new URL(value);

    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error("Only http and https URLs are supported.");
    }

    return parsed.toString().replace(/\/$/, "");
  } catch {
    throw new Error(
      `Invalid ${label}: "${value}". Set an absolute http(s) URL before production deployment.`,
    );
  }
}

export const siteConfig = {
  name: "Localezo Blog",
  shortName: "Localezo",
  description:
    "Practical editorial resources for discovering, comparing, and evaluating local businesses.",
  siteUrl: parseHttpUrl(SITE_URL_ENV, "NEXT_PUBLIC_SITE_URL"),
  localezoUrl: LOCALEZO_URL_ENV
    ? parseHttpUrl(LOCALEZO_URL_ENV, "NEXT_PUBLIC_LOCALEZO_URL")
    : null,
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  usesMockData: true,
  locale: "en_US",
  defaultOgImage: "/images/og/default.svg",
} as const;

export function absoluteUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, `${siteConfig.siteUrl}/`).toString();
}

export function canonicalUrl(path: string): string {
  return absoluteUrl(path);
}

export function getLocalezoHref(): string {
  return siteConfig.localezoUrl ?? "/about";
}

export function isPubliclyIndexable(flags: {
  isPublished: boolean;
  isIndexed: boolean;
}): boolean {
  return siteConfig.allowIndexing && flags.isPublished && flags.isIndexed;
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function getDataNotice(): string | null {
  return siteConfig.usesMockData
    ? "Demo content for layout review. Replace with approved editorial records before publishing."
    : null;
}

export function resolvePostImage(post: { ogImage: string | null }): string {
  return post.ogImage ?? siteConfig.defaultOgImage;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  image,
}: PageMetadataOptions): Metadata {
  const canonical = absoluteUrl(path);
  const ogImage = image ?? siteConfig.defaultOgImage;

  return {
    title,
    description,
    alternates: { canonical },
    robots: {
      index: siteConfig.allowIndexing,
      follow: siteConfig.allowIndexing,
    },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
