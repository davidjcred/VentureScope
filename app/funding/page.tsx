import type { Metadata } from "next";
import Link from "next/link";
import { SampleBadge } from "@/components/Cards";
import { LeadInvestorLink } from "@/components/Cards";
import { allRounds, fmtDate, fmtMoney } from "@/lib/data";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Funding Rounds — VentureScope (Demo)",
  description:
    "Browse every fictional sample funding round in the VentureScope demo directory, newest first, with amounts and lead investors.",
};

export default function FundingPage() {
  const rounds = allRounds();
  const total = rounds.reduce((s, r) => s + r.amountM, 0);
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Funding rounds</h1>
        <SampleBadge />
      </div>
      <p className="mt-3 max-w-2xl text-muted">
        {rounds.length} fictional rounds worth {fmtMoney(total)} in total, newest first. Every round,
        amount and date on this page is invented sample data.
      </p>
      <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-white">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-mist-soft text-xs uppercase tracking-wide text-muted">
              <th className="px-4 py-3 font-bold">Company</th>
              <th className="px-4 py-3 font-bold">Round</th>
              <th className="px-4 py-3 font-bold">Amount</th>
              <th className="px-4 py-3 font-bold">Date</th>
              <th className="px-4 py-3 font-bold">Lead investor</th>
            </tr>
          </thead>
          <tbody>
            {rounds.map((r) => (
              <tr key={`${r.companySlug}-${r.type}-${r.date}`} className="border-b border-border last:border-0 hover:bg-mist-soft">
                <td className="px-4 py-3">
                  <Link href={`/companies/${r.companySlug}`} className="font-bold text-accent-dark hover:underline">
                    {r.companyName}
                  </Link>
                </td>
                <td className="px-4 py-3 font-semibold text-ink">{r.type}</td>
                <td className="px-4 py-3 font-bold text-money">{fmtMoney(r.amountM)}</td>
                <td className="px-4 py-3 text-muted">{fmtDate(r.date)}</td>
                <td className="px-4 py-3"><LeadInvestorLink slug={r.leadInvestor} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
