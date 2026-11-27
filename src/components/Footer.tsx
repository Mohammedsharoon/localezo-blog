import Link from "next/link";
import { getLocalezoHref } from "@/lib/site";

const footerLinks = [
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
] as const;

export function Footer() {
  const localezoHref = getLocalezoHref();
  const isExternalLocalezoLink = localezoHref.startsWith("http");

  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <p className="text-base font-semibold tracking-tight">Localezo Blog</p>
            <p className="mt-2 text-sm leading-7 text-muted">
              Editorial resources for discovering, comparing, and evaluating local businesses.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                {isExternalLocalezoLink ? (
                  <a
                    href={localezoHref}
                    className="hover:text-ink"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Localezo
                  </a>
                ) : (
                  <Link href={localezoHref} className="hover:text-ink">
                    Localezo
                  </Link>
                )}
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-10 border-t border-line pt-6 text-xs text-muted">
          Sample frontend architecture. Content and policies require approval before launch.
        </p>
      </div>
    </footer>
  );
}
