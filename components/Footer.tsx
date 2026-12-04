import Link from "next/link";
import { LogoMark } from "@/components/Header";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-navy text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2" aria-label="VentureScope home">
            <LogoMark />
            <span className="text-lg font-extrabold tracking-tight">
              Venture<span className="text-sky-300">Scope</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
            A demo directory of fictional companies, funding rounds and investors. Built to show how a
            private-market database can look and feel — with sample data only.
          </p>
        </div>
        <nav aria-label="Explore">
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/discover" className="text-slate-200 hover:text-white">Discover companies</Link></li>
            <li><Link href="/companies" className="text-slate-200 hover:text-white">All companies</Link></li>
            <li><Link href="/investors" className="text-slate-200 hover:text-white">Investors</Link></li>
            <li><Link href="/funding" className="text-slate-200 hover:text-white">Funding rounds</Link></li>
            <li><Link href="/lists" className="text-slate-200 hover:text-white">Lists &amp; rankings</Link></li>
            <li><Link href="/news" className="text-slate-200 hover:text-white">News</Link></li>
          </ul>
        </nav>
        <nav aria-label="About">
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">About</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about" className="text-slate-200 hover:text-white">About this demo</Link></li>
            <li><Link href="/about#sample-data" className="text-slate-200 hover:text-white">Sample data policy</Link></li>
            <li><Link href="/about#security" className="text-slate-200 hover:text-white">Security &amp; privacy</Link></li>
          </ul>
        </nav>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-400">No accounts. No tracking.</h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            VentureScope has no sign-up, no login and no analytics. Search and filters run entirely in
            your browser, and every figure on this site is fictional sample data.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 text-xs leading-relaxed text-slate-400">
          <p>
            Unofficial design preview inspired by the company-database category. All companies, people,
            funding amounts, valuations and dates on this site are fictional sample data. VentureScope is
            not affiliated with, endorsed by, or connected to Crunchbase or any real company, investor or
            publication named anywhere on this site.
          </p>
          <p className="mt-2">© 2026 VentureScope (demo). All data shown is sample data.</p>
        </div>
      </div>
    </footer>
  );
}
