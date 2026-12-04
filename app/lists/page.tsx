import type { Metadata } from "next";
import Link from "next/link";
import { CompanyCard, SampleBadge } from "@/components/Cards";
import { COMPANIES, INVESTORS, allRounds, fmtMoney, totalFunding } from "@/lib/data";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Lists & Rankings — VentureScope (Demo)",
  description:
    "Ranked lists from the VentureScope demo dataset: most-funded sample companies, newest rounds, most active sample investors and fastest-growing teams.",
};

function RankList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-white p-6">
      <h2 className="text-xl font-extrabold">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function ListsPage() {
  const mostFunded = [...COMPANIES].sort((a, b) => totalFunding(b) - totalFunding(a)).slice(0, 5);
  const biggestRounds = [...allRounds()].sort((a, b) => b.amountM - a.amountM).slice(0, 5);
  const mostActive = [...INVESTORS].sort((a, b) => b.portfolio.length - a.portfolio.length).slice(0, 5);
  const biggestTeams = [...COMPANIES].sort((a, b) => b.employees - a.employees).slice(0, 5);
  const newest = [...COMPANIES].sort((a, b) => b.founded - a.founded).slice(0, 4);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Lists &amp; rankings</h1>
        <SampleBadge />
      </div>
      <p className="mt-3 max-w-2xl text-muted">
        Ranked lists computed from the fictional sample dataset. Nothing here describes real companies
        or real funding — every entry is invented for this demo.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <RankList title="Most funded companies">
          <ol className="space-y-3">
            {mostFunded.map((c, i) => (
              <li key={c.slug} className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-extrabold text-accent-dark">
                  {i + 1}
                </span>
                <Link href={`/companies/${c.slug}`} className="font-bold text-ink hover:text-accent-dark hover:underline">
                  {c.name}
                </Link>
                <span className="ml-auto font-bold text-money">{fmtMoney(totalFunding(c))}</span>
              </li>
            ))}
          </ol>
        </RankList>

        <RankList title="Biggest single rounds">
          <ol className="space-y-3">
            {biggestRounds.map((r) => (
              <li key={`${r.companySlug}-${r.type}-${r.date}`} className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Link href={`/companies/${r.companySlug}`} className="font-bold text-ink hover:text-accent-dark hover:underline">
                  {r.companyName}
                </Link>
                <span className="text-sm text-muted">{r.type}</span>
                <span className="ml-auto font-bold text-money">{fmtMoney(r.amountM)}</span>
              </li>
            ))}
          </ol>
        </RankList>

        <RankList title="Most active investors">
          <ol className="space-y-3">
            {mostActive.map((inv, i) => (
              <li key={inv.slug} className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-extrabold text-accent-dark">
                  {i + 1}
                </span>
                <Link href={`/investors/${inv.slug}`} className="font-bold text-ink hover:text-accent-dark hover:underline">
                  {inv.name}
                </Link>
                <span className="ml-auto text-sm text-muted">
                  {inv.portfolio.length} sample {inv.portfolio.length === 1 ? "company" : "companies"}
                </span>
              </li>
            ))}
          </ol>
        </RankList>

        <RankList title="Largest teams">
          <ol className="space-y-3">
            {biggestTeams.map((c, i) => (
              <li key={c.slug} className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-extrabold text-accent-dark">
                  {i + 1}
                </span>
                <Link href={`/companies/${c.slug}`} className="font-bold text-ink hover:text-accent-dark hover:underline">
                  {c.name}
                </Link>
                <span className="ml-auto text-sm text-muted">{c.employees} employees</span>
              </li>
            ))}
          </ol>
        </RankList>
      </div>

      <section className="mt-6">
        <h2 className="text-2xl font-extrabold">Newest companies in the directory</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {newest.map((c) => (
            <CompanyCard key={c.slug} company={c} />
          ))}
        </div>
      </section>
    </div>
  );
}
