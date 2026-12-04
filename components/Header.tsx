"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";

const NAV = [
  { href: "/discover", label: "Discover" },
  { href: "/companies", label: "Companies" },
  { href: "/investors", label: "Investors" },
  { href: "/funding", label: "Funding" },
  { href: "/lists", label: "Lists" },
  { href: "/news", label: "News" },
];

export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-lg bg-navy text-white"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="3.5" fill="currentColor" />
        <path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/discover?q=${encodeURIComponent(q)}` : "/discover");
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:gap-5">
        <Link href="/" className="flex items-center gap-2" aria-label="VentureScope home">
          <LogoMark />
          <span className="text-lg font-extrabold tracking-tight text-navy">
            Venture<span className="text-accent">Scope</span>
          </span>
          <span className="hidden rounded-full bg-warning-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-warning sm:inline-block">
            Demo data
          </span>
        </Link>

        <nav className="ml-2 hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
                pathname === item.href || pathname.startsWith(`${item.href}/`)
                  ? "bg-accent-soft text-accent-dark"
                  : "text-body hover:bg-mist hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="ml-auto hidden min-w-0 flex-1 max-w-xs items-center md:flex" role="search">
          <label htmlFor="header-search" className="sr-only">
            Search companies and investors
          </label>
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              id="header-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search companies, investors…"
              className="w-full rounded-full border border-border bg-mist-soft py-2 pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
          </div>
        </form>

        <Link
          href="/about"
          className="hidden rounded-full bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-accent-dark sm:inline-block"
        >
          About the demo
        </Link>

        <button
          type="button"
          className="ml-auto inline-flex items-center justify-center rounded-lg border border-border p-2 text-ink lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-white px-4 py-3 lg:hidden">
          <form onSubmit={submitSearch} className="mb-3" role="search">
            <label htmlFor="mobile-search" className="sr-only">
              Search companies and investors
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                id="mobile-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search companies, investors…"
                className="w-full rounded-full border border-border bg-mist-soft py-2 pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
              />
            </div>
          </form>
          <nav className="grid gap-1" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                  pathname === item.href ? "bg-accent-soft text-accent-dark" : "text-body hover:bg-mist"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-navy px-3 py-2 text-sm font-bold text-white"
            >
              About the demo
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
