import { Breadcrumbs } from "@/components/Breadcrumbs";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Contact",
  description: "Contact information for the Localezo Blog.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <header className="mt-10">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Contact</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          Contact channels will be published here when approved details are available.
        </p>
      </header>

      <div className="mt-10 rounded-2xl border border-line bg-surface p-6 leading-8 text-muted">
        <h2 className="text-xl font-semibold tracking-tight text-ink">Editorial enquiries</h2>
        <p className="mt-3">
          No email address, phone number, or form is included in this architecture phase. Add only
          verified contact details before launch.
        </p>
      </div>
    </div>
  );
}
