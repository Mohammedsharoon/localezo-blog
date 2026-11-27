import { Breadcrumbs } from "@/components/Breadcrumbs";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Draft privacy information for the Localezo Blog.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <header className="mt-10">
        <p className="mock-notice inline-flex rounded-full px-3 py-1 text-xs">Draft — requires legal review</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          This page is a structural placeholder for the approved privacy policy.
        </p>
      </header>

      <div className="mt-10 space-y-6 leading-8 text-muted">
        <h2 className="text-2xl font-semibold tracking-tight text-ink">Current status</h2>
        <p>
          This frontend phase does not add analytics, advertising scripts, forms, accounts, or
          third-party tracking. Final privacy disclosures should be added after the production data
          and advertising configuration are confirmed.
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-ink">Before launch</h2>
        <p>
          Replace this draft with approved policy text that accurately describes data collection,
          cookies, advertising, contact details, and retention practices.
        </p>
      </div>
    </div>
  );
}
