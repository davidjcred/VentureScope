import Link from "next/link";
import { ArrowRight, Building2, LineChart, Newspaper, TrendingUp, Users } from "lucide-react";
import SearchForm from "@/components/SearchForm";
import { CompanyCard, InvestorCard, SampleBadge } from "@/components/Cards";
import { LeadInvestorLink } from "@/components/Cards";
import {
  COMPANIES,
  INVESTORS,
  NEWS,
  allRounds,
  fmtDate,
  fmtMoney,
  totalFunding,
} from "@/lib/data";

export const dynamic = "force-static";

export default function HomePage() {
  const trending = [...COMPANIES].sort((a, b) => totalFunding(b) - totalFunding(a)).slice(0, 4);
  const recentRounds = allRounds().slice(0, 4);
  const latestNews = [...NEWS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const totalRaised = COMPANIES.reduce((s, c) => s + totalFunding(c), 0);
  const industryCounts = new Map<string, number>();
  COMPANIES.forEach((c) => industryCounts.set(c.industry, (industryCounts.get(c.industry) ?? 0) + 1));

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto w-full max-w-6xl px-4 pb-14 pt-14 sm:pt-20">
          <div className="flex items-center gap-3">
            <SampleBadge />
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-300">
              Demo directory — no real data
            </span>
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Know the companies shaping what&apos;s next — before everyone else does.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-300">
            Search fictional sample companies, follow their funding rounds and meet the investors
            backing them. VentureScope is a design demo: every name, number and date here is invented
            sample data.
          </p>
          <div className="mt-8 max-w-2xl">
            <SearchForm />
          </div>
          <p className="mt-4 text-sm text-slate-400">
            Try:{" "}
            <Link href="/discover?q=fintech" className="font-semibold text-sky-300 hover:text-white">fintech</Link>
            {" · "}
            <Link href="/discover?industry=Artificial%20Intelligence" className="font-semibold text-sky-300 hover:text-white">AI companies</Link>
            {" · "}
            <Link href="/discover?stage=Seed" className="font-semibold text-sky-300 hover:text-white">seed-stage</Link>
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { icon: Building2, value: String(COMPANIES.length), label: "Sample companies" },
              { icon: Users, value: String(INVESTORS.length), label: "Sample investors" },
              { icon: LineChart, value: String(allRounds().length), label: "Sample funding rounds" },
              { icon: TrendingUp, value: fmtMoney(totalRaised), label: "Sample funding tracked" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/10 px-4 py-4">
                <stat.icon className="h-5 w-5 text-sky-300" />
                <dd className="mt-2 text-2xl font-extrabold text-white">{stat.value}</dd>
                <dt className="text-sm text-slate-300">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Trending companies */}
      <section className="mx-auto w-full max-w-6xl px-4 py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Trending companies</h2>
            <p className="mt-2 text-muted">The best-funded sample companies in this demo directory.</p>
          </div>
          <Link href="/companies" className="inline-flex items-center gap-1 text-sm font-bold text-accent-dark hover:underline">
            View all companies <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((c) => (
            <CompanyCard key={c.slug} company={c} />
          ))}
        </div>
      </section>

      {/* Recent funding */}
      <section className="bg-mist">
        <div className="mx-auto w-full max-w-6xl px-4 py-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">Recent funding highlights</h2>
              <p className="mt-2 text-muted">The latest fictional rounds in the demo dataset.</p>
            </div>
            <Link href="/funding" className="inline-flex items-center gap-1 text-sm font-bold text-accent-dark hover:underline">
              All funding rounds <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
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
                {recentRounds.map((r) => (
                  <tr key={`${r.companySlug}-${r.type}-${r.date}`} className="border-b border-border last:border-0">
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
      </section>

      {/* Top investors */}
      <section className="mx-auto w-full max-w-6xl px-4 py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Investors to watch</h2>
            <p className="mt-2 text-muted">Fictional funds backing the sample companies.</p>
          </div>
          <Link href="/investors" className="inline-flex items-center gap-1 text-sm font-bold text-accent-dark hover:underline">
            View all investors <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INVESTORS.slice(0, 3).map((inv) => (
            <InvestorCard key={inv.slug} investor={inv} />
          ))}
        </div>
      </section>

      {/* Browse by industry */}
      <section className="bg-mist">
        <div className="mx-auto w-full max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Browse by industry</h2>
          <p className="mt-2 text-muted">Jump into a sector and see who is building there.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {[...industryCounts.entries()].map(([industry, count]) => (
              <Link
                key={industry}
                href={`/discover?industry=${encodeURIComponent(industry)}`}
                className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-accent hover:text-accent-dark"
              >
                {industry} <span className="text-muted">({count})</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* News teaser */}
      <section className="mx-auto w-full max-w-6xl px-4 py-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">From the demo newsroom</h2>
            <p className="mt-2 text-muted">Fictional headlines about the fictional companies in this directory.</p>
          </div>
          <Link href="/news" className="inline-flex items-center gap-1 text-sm font-bold text-accent-dark hover:underline">
            All news <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {latestNews.map((item) => (
            <article key={item.slug} className="rounded-xl border border-border bg-white p-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-accent-dark">
                <Newspaper className="h-3.5 w-3.5" /> {item.category} · {fmtDate(item.date)}
              </p>
              <h3 className="mt-3 text-base font-bold leading-snug text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-16">
        <div className="rounded-2xl bg-navy px-6 py-10 text-center text-white sm:px-12">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Explore the whole demo directory</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Twelve fictional companies, six fictional investors, {allRounds().length} fictional rounds — all
            searchable, filterable and free to browse. No account, no tracking, no real data.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/discover" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-navy hover:bg-accent-soft">
              Start discovering
            </Link>
            <Link href="/about" className="rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white hover:bg-white/10">
              How the demo works
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
