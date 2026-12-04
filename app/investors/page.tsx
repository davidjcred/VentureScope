import type { Metadata } from "next";
import { InvestorCard, SampleBadge } from "@/components/Cards";
import { INVESTORS } from "@/lib/data";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Investors — VentureScope (Demo)",
  description:
    "Browse the fictional sample investors in the VentureScope demo directory, with their focus areas and sample portfolios.",
};

export default function InvestorsPage() {
  const sorted = [...INVESTORS].sort((a, b) => b.portfolio.length - a.portfolio.length);
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Investors</h1>
        <SampleBadge />
      </div>
      <p className="mt-3 max-w-2xl text-muted">
        Every investor here is fictional. These {INVESTORS.length} sample funds are ranked by how many
        sample companies sit in their demo portfolio.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((inv) => (
          <InvestorCard key={inv.slug} investor={inv} />
        ))}
      </div>
    </div>
  );
}
