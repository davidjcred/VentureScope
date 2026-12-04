import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, Target } from "lucide-react";
import { CompanyCard, LogoTile, SampleBadge } from "@/components/Cards";
import { INVESTORS, getCompany, getInvestor } from "@/lib/data";

export const dynamic = "force-static";

export function generateStaticParams() {
  return INVESTORS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const investor = getInvestor(slug);
  if (!investor) return {};
  return {
    title: `${investor.name} — Investor Profile (Sample Data) | VentureScope`,
    description: `${investor.name}: ${investor.kind} based in ${investor.location}. Fictional sample investor profile on the VentureScope demo directory.`,
  };
}

export default async function InvestorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const investor = getInvestor(slug);
  if (!investor) notFound();

  const portfolio = investor.portfolio.map((s) => getCompany(s)!).filter(Boolean);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10">
      <Link href="/investors" className="inline-flex items-center gap-1 text-sm font-bold text-accent-dark hover:underline">
        <ArrowLeft className="h-4 w-4" /> All investors
      </Link>

      <div className="mt-6 rounded-2xl border border-border bg-mist-soft p-6 sm:p-8">
        <div className="flex flex-wrap items-start gap-5">
          <LogoTile name={investor.name} initials={investor.initials} color={investor.color} size={72} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl font-extrabold sm:text-4xl">{investor.name}</h1>
              <SampleBadge />
            </div>
            <p className="mt-2 text-lg text-body">
              {investor.kind} · {investor.location}
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed text-body">{investor.description}</p>
        <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-border">
            <CalendarDays className="h-4 w-4 text-muted" />
            <dt className="mt-2 text-xs text-muted">Founded</dt>
            <dd className="mt-0.5 text-sm font-bold text-ink">{investor.founded}</dd>
          </div>
          <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-border">
            <MapPin className="h-4 w-4 text-muted" />
            <dt className="mt-2 text-xs text-muted">Based in</dt>
            <dd className="mt-0.5 text-sm font-bold text-ink">{investor.location}</dd>
          </div>
          <div className="rounded-xl bg-white px-4 py-3 ring-1 ring-border">
            <Target className="h-4 w-4 text-muted" />
            <dt className="mt-2 text-xs text-muted">Portfolio in this demo</dt>
            <dd className="mt-0.5 text-sm font-bold text-ink">{portfolio.length} sample companies</dd>
          </div>
        </dl>
        <div className="mt-6">
          <h2 className="text-sm font-bold uppercase tracking-wide text-muted">Investment focus</h2>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {investor.focus.map((f) => (
              <span key={f} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-body ring-1 ring-border">
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section aria-labelledby="portfolio-heading" className="mt-10">
        <h2 id="portfolio-heading" className="text-2xl font-extrabold">Portfolio</h2>
        <p className="mt-1 text-sm text-muted">
          Sample companies this fictional investor is linked to in the demo dataset.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((c) => (
            <CompanyCard key={c.slug} company={c} />
          ))}
        </div>
      </section>

      <aside className="mt-10 rounded-xl bg-warning-soft p-4 text-sm leading-relaxed text-body">
        <p className="font-bold text-warning">About this profile</p>
        <p className="mt-1">
          {investor.name} is a fictional investor created for this demo. Its focus areas, history and
          portfolio are invented sample data — not real information about any real fund.
        </p>
      </aside>
    </div>
  );
}
