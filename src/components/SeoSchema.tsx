import type { JsonLdDocument } from "@/lib/types";

interface SeoSchemaProps {
  document: JsonLdDocument;
}

/**
 * Isolated JSON-LD emitter.
 * This is the only place that writes a script payload. The "<" character is
 * escaped to prevent a string value from breaking out of the script element.
 */
export function SeoSchema({ document }: SeoSchemaProps) {
  const serialized = JSON.stringify(document)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
