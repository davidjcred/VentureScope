import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, CalendarDays, Globe, MapPin, TrendingUp, Users } from "lucide-react";
import { LogoTile, SampleBadge, StageChip } from "@/components/Cards";
import { LeadInvestorLink } from "@/components/Cards";
import { COMPANIES, companyInvestors, fmtDate, fmtMoney, getCompany, totalFunding } from "@/lib/data";

export const dynamic = "force-static";

export function generateStaticParams() {
  return COMPANIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompany(slug);
  if (!company) return {};
  return {
    title: `${company.name} — Company Profile (Sample Data) | VentureScope`,
    description: `${company.name}: ${company.tagline}. Fictional sample company profile on the VentureScope demo directory.`,
  };
}

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const company = getCompany(slug);
  if (!company) notFound();

  const total = totalFunding(company);
  const investors = companyInvestors(company);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <Link href="/companies" className="inline-flex items-center gap-1 text-sm font-bold text-accent-dark hover:underline">
        <ArrowLeft className="h-4 w-4" /> All companies
      </Link>

      {/* Overview header */}
      <div className="mt-6 rounded-2xl border border-border bg-mist-soft p-6 sm:p-8">
        <div className="flex flex-wrap items-start gap-5">
          <LogoTile name={company.name} initials={company.initials} color={company.color} size={72} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-extrabold sm:text-4xl">{company.name}</h1>
              <SampleBadge />
            </div>
            <p className="mt-2 text-lg text-body">{company.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <StageChip stage={company.stage} />
              <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-body ring-1 ring-border">{company.industry}</span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-body ring-1 ring-border">{company.location}</span>
            </div>
          </div>
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed text-body">{company.description}</p>
        <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { icon: TrendingUp, label: "Total raised", value: fmtMoney(total) },
            { icon: Building2, label: "Valuation", value: company.valuationM ? fmtMoney(company.valuationM) : "Undisclosed" },
            { icon: CalendarDays, label: "Founded", value: String(company.founded) },
            { icon: Users, label: "Employees", value: String(company.employees) },
            { icon: MapPin, label: "Headquarters", value: company.location },
            { icon: Globe, label: "Website", value: company.website },
          ].map((fact) => (
            <div key={fact.label} className="rounded-xl bg-white px-4 py-3 ring-1 ring-border">
              <fact.icon className="h-4 w-4 text-muted" />
              <dt className="mt-2 text-xs text-muted">{fact.label}</dt>
              <dd className="mt-0.5 text-sm font-bold text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {/* Funding rounds */}
          <section aria-labelledby="funding-heading">
            <h2 id="funding-heading" className="text-2xl font-extrabold">Funding rounds</h2>
            <p className="mt-1 text-sm text-muted">
              {company.rounds.length} fictional rounds, {fmtMoney(total)} raised in total. Sample data only.
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-white">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-mist-soft text-xs uppercase tracking-wide text-muted">
                    <th className="px-4 py-3 font-bold">Round</th>
                    <th className="px-4 py-3 font-bold">Amount</th>
                    <th className="px-4 py-3 font-bold">Date</th>
                    <th className="px-4 py-3 font-bold">Lead investor</th>
                  </tr>
                </thead>
                <tbody>
                  {[...company.rounds].sort((a, b) => b.date.localeCompare(a.date)).map((r) => (
                    <tr key={`${r.type}-${r.date}`} className="border-b border-border last:border-0">
                      <td className="px-4 py-3 font-bold text-ink">{r.type}</td>
                      <td className="px-4 py-3 font-bold text-money">{fmtMoney(r.amountM)}</td>
                      <td className="px-4 py-3 text-muted">{fmtDate(r.date)}</td>
                      <td className="px-4 py-3"><LeadInvestorLink slug={r.leadInvestor} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-4 space-y-2">
              {[...company.rounds].sort((a, b) => b.date.localeCompare(a.date)).map((r) => (
                <li key={`note-${r.type}-${r.date}`} className="text-sm text-muted">
                  <span className="font-semibold text-ink">{r.type} · {fmtMoney(r.amountM)}:</span> {r.note}
                </li>
              ))}
            </ul>
          </section>

          {/* Timeline */}
          <section aria-labelledby="timeline-heading" className="mt-10">
            <h2 id="timeline-heading" className="text-2xl font-extrabold">Timeline</h2>
            <ol className="mt-4 space-y-0 border-l-2 border-border pl-6">
              {company.timeline.map((t) => (
                <li key={t.date} className="relative pb-5 last:pb-0">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-accent ring-2 ring-accent-soft" />
                  <p className="text-xs font-bold uppercase tracking-wide text-muted">{fmtDate(t.date)}</p>
                  <p className="mt-1 text-sm leading-relaxed text-body">{t.event}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div>
          {/* Investors */}
          <section aria-labelledby="investors-heading">
            <h2 id="investors-heading" className="text-2xl font-extrabold">Investors</h2>
            <p className="mt-1 text-sm text-muted">Fictional funds linked to this sample company.</p>
            <ul className="mt-4 space-y-3">
              {investors.map((inv) => (
                <li key={inv.slug}>
                  <Link
                    href={`/investors/${inv.slug}`}
                    className="flex items-center gap-3 rounded-xl border border-border bg-white p-3 hover:border-accent"
                  >
                    <LogoTile name={inv.name} initials={inv.initials} color={inv.color} size={40} />
                    <span>
                      <span className="block text-sm font-bold text-ink">{inv.name}</span>
                      <span className="block text-xs text-muted">{inv.kind} · {inv.location}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Team */}
          <section aria-labelledby="team-heading" className="mt-10">
            <h2 id="team-heading" className="text-2xl font-extrabold">Team</h2>
            <p className="mt-1 text-sm text-muted">Fictional people for this sample company.</p>
            <ul className="mt-4 space-y-3">
              {company.team.map((m) => (
                <li key={m.name} className="flex items-center gap-3 rounded-xl border border-border bg-white p-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-extrabold text-accent-dark">
                    {m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{m.name}</span>
                    <span className="block text-xs text-muted">{m.role}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <aside className="mt-10 rounded-xl bg-warning-soft p-4 text-sm leading-relaxed text-body">
            <p className="font-bold text-warning">About this profile</p>
            <p className="mt-1">
              {company.name} is a fictional company created for this demo. Its funding rounds,
              investors, team and timeline are invented sample data — not real information about any
              real company.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
