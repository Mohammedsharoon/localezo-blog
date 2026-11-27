/**
 * Future Localezo business-category mapping.
 *
 * Keys are approved `businessCategoryId` values from the Localezo directory.
 * Values must be approved internal paths on this site. The map is intentionally
 * empty until real destinations are confirmed; no IDs, paths, business URLs, or
 * external redirects are invented.
 */
const LOCALEZO_CATEGORY_PATHS: Readonly<Record<string, string>> = {};

function isInternalPath(value: string): boolean {
  return value.startsWith("/") && !value.startsWith("//");
}

export function getLocalezoCategoryHref(businessCategoryId: string | null): string | null {
  if (!businessCategoryId) return null;

  const path = LOCALEZO_CATEGORY_PATHS[businessCategoryId];
  if (!path || !isInternalPath(path)) return null;

  return path;
}
