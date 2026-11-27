import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";

/**
 * robots.txt is advisory only. It is not an access-control mechanism and must
 * not be used to protect /admin/, /api/, or /draft/ routes.
 */
export default function robots(): MetadataRoute.Robots {
  const plannedPrivatePaths = ["/admin/", "/api/", "/draft/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: siteConfig.allowIndexing ? "/" : undefined,
        disallow: siteConfig.allowIndexing ? plannedPrivatePaths : ["/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
