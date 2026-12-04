"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SearchX } from "lucide-react";
import { CompanyCard, SampleBadge } from "@/components/Cards";
import { COMPANIES, INDUSTRIES, LOCATIONS, STAGES, totalFunding } from "@/lib/data";

type FundingBucket = "all" | "under10" | "10to50" | "50to100" | "over100";

const BUCKETS: { value: FundingBucket; label: string }[] = [
  { value: "all", label: "Any funding" },
  { value: "under10", label: "Under $10M" },
  { value: "10to50", label: "$10M – $50M" },
  { value: "50to100", label: "$50M – $100M" },
  { value: "over100", label: "Over $100M" },
];

function inBucket(totalM: number, bucket: FundingBucket): boolean {
  switch (bucket) {
    case "under10":
      return totalM < 10;
    case "10to50":
      return totalM >= 10 && totalM < 50;
    case "50to100":
      return totalM >= 50 && totalM < 100;
    case "over100":
      return totalM >= 100;
    default:
      return true;
  }
}

export default function DiscoverClient() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [industry, setIndustry] = useState(params.get("industry") ?? "all");
  const [stage, setStage] = useState(params.get("stage") ?? "all");
  const [location, setLocation] = useState("all");
  const [bucket, setBucket] = useState<FundingBucket>("all");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPANIES.filter((c) => {
      if (q) {
        const hay = `${c.name} ${c.tagline} ${c.description} ${c.industry} ${c.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (industry !== "all" && c.industry !== industry) return false;
      if (stage !== "all" && c.stage !== stage) return false;
      if (location !== "all" && c.location !== location) return false;
      if (!inBucket(totalFunding(c), bucket)) return false;
      return true;
    });
  }, [query, industry, stage, location, bucket]);

  const selectClass =
    "rounded-full border border-border bg-white px-3 py-2 text-sm font-semibold text-ink focus:border-accent focus:outline-none";

  return (
    <div>
      <div className="rounded-xl border border-border bg-mist-soft p-4 sm:p-5">
        <label htmlFor="discover-search" className="sr-only">
          Search companies
        </label>
        <input
          id="discover-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, keyword, industry or city…"
          className="w-full rounded-full border border-border bg-white px-4 py-3 text-base text-ink placeholder:text-muted focus:border-accent focus:outline-none"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <select value={industry} onChange={(e) => setIndustry(e.target.value)} aria-label="Filter by industry" className={selectClass}>
            <option value="all">All industries</option>
            {INDUSTRIES.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
          <select value={stage} onChange={(e) => setStage(e.target.value)} aria-label="Filter by stage" className={selectClass}>
            <option value="all">All stages</option>
            {STAGES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Filter by location" className={selectClass}>
            <option value="all">All locations</option>
            {LOCATIONS.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <select value={bucket} onChange={(e) => setBucket(e.target.value as FundingBucket)} aria-label="Filter by total funding" className={selectClass}>
            {BUCKETS.map((b) => (
              <option key={b.value} value={b.value}>{b.label}</option>
            ))}
          </select>
          {(query || industry !== "all" || stage !== "all" || location !== "all" || bucket !== "all") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setIndustry("all");
                setStage("all");
                setLocation("all");
                setBucket("all");
              }}
              className="rounded-full bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-accent-dark"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold text-muted" aria-live="polite">
        {results.length} {results.length === 1 ? "company" : "companies"} found · <SampleBadge />
      </p>

      {results.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-xl border border-dashed border-border bg-mist-soft px-6 py-14 text-center">
          <SearchX className="h-10 w-10 text-muted" />
          <h2 className="mt-4 text-lg font-bold text-ink">No sample companies match those filters</h2>
          <p className="mt-2 max-w-md text-sm text-muted">
            This demo directory only holds {COMPANIES.length} fictional companies. Try clearing a filter
            or searching for a broader term like “fintech” or “AI”.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c) => (
            <CompanyCard key={c.slug} company={c} />
          ))}
        </div>
      )}
    </div>
  );
}
