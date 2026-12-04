import Link from "next/link";
import { ArrowUpRight, MapPin, Users } from "lucide-react";
import { fmtMoney, getInvestor, lastRound, totalFunding, type Company, type Investor } from "@/lib/data";

export function LogoTile({
  name,
  initials,
  color,
  size = 48,
}: {
  name: string;
  initials: string;
  color: string;
  size?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-xl font-extrabold text-white"
      style={{ width: size, height: size, backgroundColor: color, fontSize: size * 0.36 }}
      title={name}
    >
      {initials}
    </span>
  );
}

export function SampleBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-warning-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-warning ${className}`}
    >
      Sample data
    </span>
  );
}

export function StageChip({ stage }: { stage: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-accent-dark">
      {stage}
    </span>
  );
}

export function CompanyCard({ company }: { company: Company }) {
  const total = totalFunding(company);
  const last = lastRound(company);
  return (
    <Link
      href={`/companies/${company.slug}`}
      className="group flex flex-col rounded-xl border border-border bg-white p-5 shadow-[0_1px_2px_rgba(11,31,58,0.06)] hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_8px_24px_rgba(11,31,58,0.10)]"
    >
      <div className="flex items-start gap-3">
        <LogoTile name={company.name} initials={company.initials} color={company.color} />
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold text-ink group-hover:text-accent-dark">
            {company.name}
          </h3>
          <p className="mt-0.5 line-clamp-2 text-sm leading-snug text-muted">{company.tagline}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        <StageChip stage={company.stage} />
        <span className="inline-flex items-center rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-body">
          {company.industry}
        </span>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-sm">
        <div>
          <dt className="text-xs text-muted">Total raised</dt>
          <dd className="mt-0.5 font-bold text-money">{fmtMoney(total)}</dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Last round</dt>
          <dd className="mt-0.5 font-bold text-ink">
            {last.type} · {fmtMoney(last.amountM)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Team</dt>
          <dd className="mt-0.5 flex items-center gap-1 font-bold text-ink">
            <Users className="h-3.5 w-3.5 text-muted" /> {company.employees}
          </dd>
        </div>
      </dl>
      <p className="mt-3 flex items-center gap-1 text-xs text-muted">
        <MapPin className="h-3.5 w-3.5" /> {company.location} · Founded {company.founded}
      </p>
    </Link>
  );
}

export function InvestorCard({ investor }: { investor: Investor }) {
  return (
    <Link
      href={`/investors/${investor.slug}`}
      className="group flex flex-col rounded-xl border border-border bg-white p-5 shadow-[0_1px_2px_rgba(11,31,58,0.06)] hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_8px_24px_rgba(11,31,58,0.10)]"
    >
      <div className="flex items-start gap-3">
        <LogoTile name={investor.name} initials={investor.initials} color={investor.color} />
        <div className="min-w-0">
          <h3 className="text-base font-bold text-ink group-hover:text-accent-dark">{investor.name}</h3>
          <p className="mt-0.5 text-sm text-muted">
            {investor.kind} · {investor.location}
          </p>
        </div>
      </div>
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-body">{investor.description}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {investor.focus.map((f) => (
          <span key={f} className="inline-flex items-center rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-body">
            {f}
          </span>
        ))}
      </div>
      <p className="mt-4 border-t border-border pt-3 text-sm">
        <span className="font-bold text-ink">{investor.portfolio.length}</span>{" "}
        <span className="text-muted">sample companies in portfolio</span>
      </p>
    </Link>
  );
}

export function RoundRowCompany({ companySlug, companyName }: { companySlug: string; companyName: string }) {
  return (
    <Link href={`/companies/${companySlug}`} className="font-bold text-accent-dark hover:underline">
      {companyName}
    </Link>
  );
}

export function LeadInvestorLink({ slug }: { slug: string }) {
  const inv = getInvestor(slug);
  if (!inv) return <span>{slug}</span>;
  return (
    <Link href={`/investors/${slug}`} className="inline-flex items-center gap-0.5 font-semibold text-ink hover:text-accent-dark hover:underline">
      {inv.name}
      <ArrowUpRight className="h-3.5 w-3.5" />
    </Link>
  );
}
