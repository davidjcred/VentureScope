import type { Metadata } from "next";
import Link from "next/link";
import { Newspaper } from "lucide-react";
import { SampleBadge } from "@/components/Cards";
import { NEWS, fmtDate, getCompany } from "@/lib/data";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "News — VentureScope (Demo)",
  description:
    "Fictional news headlines about the fictional sample companies in the VentureScope demo directory.",
};

export default function NewsPage() {
  const items = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold sm:text-4xl">News</h1>
        <SampleBadge />
      </div>
      <p className="mt-3 max-w-2xl text-muted">
        Headlines from the demo newsroom. Every story is fictional and written about the fictional
        companies in this directory — none of it happened.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map((item) => {
          const company = item.companySlug ? getCompany(item.companySlug) : undefined;
          return (
            <article key={item.slug} className="rounded-xl border border-border bg-white p-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-accent-dark">
                <Newspaper className="h-3.5 w-3.5" /> {item.category} · {fmtDate(item.date)}
              </p>
              <h2 className="mt-3 text-xl font-bold leading-snug text-ink">{item.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{item.excerpt}</p>
              {company && (
                <p className="mt-4 text-sm">
                  About:{" "}
                  <Link href={`/companies/${company.slug}`} className="font-bold text-accent-dark hover:underline">
                    {company.name}
                  </Link>
                </p>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
