import { Breadcrumbs } from "@/components/Breadcrumbs";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Terms",
  description: "Draft terms information for the Localezo Blog.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms" }]} />
      <header className="mt-10">
        <p className="mock-notice inline-flex rounded-full px-3 py-1 text-xs">Draft — requires legal review</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Terms</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          This page is a structural placeholder for the approved terms of use.
        </p>
      </header>

      <div className="mt-10 space-y-6 leading-8 text-muted">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">Current status</h2>
        <p>
          The site is in a frontend architecture phase. Editorial content, policies, and any future
          third-party services are not yet approved for publication.
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-ink">Before launch</h2>
        <p>
          Replace this draft with approved terms that match the final Localezo Blog operations and
          any future advertising or account features.
        </p>
      </div>
    </div>
  );
}
