import type { Metadata } from "next";
import { CompanyCard, SampleBadge } from "@/components/Cards";
import { COMPANIES, totalFunding } from "@/lib/data";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "All Companies — VentureScope (Demo)",
  description:
    "Browse all fictional sample companies in the VentureScope demo directory, with funding raised, stage, industry and location.",
};

export default function CompaniesPage() {
  const sorted = [...COMPANIES].sort((a, b) => totalFunding(b) - totalFunding(a));
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Companies</h1>
        <SampleBadge />
      </div>
      <p className="mt-3 max-w-2xl text-muted">
        Every company in this directory is fictional. Browse the {COMPANIES.length} sample companies,
        ranked here by total funding raised, or use Discover to filter them.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((c) => (
          <CompanyCard key={c.slug} company={c} />
        ))}
      </div>
    </div>
  );
}
