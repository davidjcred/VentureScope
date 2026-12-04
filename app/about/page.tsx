import type { Metadata } from "next";
import Link from "next/link";
import { Database, Eye, Lock, Search } from "lucide-react";
import { SampleBadge } from "@/components/Cards";
import { COMPANIES, INVESTORS, allRounds } from "@/lib/data";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "About — VentureScope (Demo)",
  description:
    "What VentureScope is: a demo company directory built with fictional sample data, no accounts, no tracking and no external services.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-extrabold sm:text-4xl">About VentureScope</h1>
        <SampleBadge />
      </div>
      <p className="mt-4 text-lg leading-relaxed text-body">
        VentureScope is a demonstration of what a private-market company directory can look like:
        searchable company profiles, funding-round tables, investor portfolios, rankings and news.
        It is a design and engineering demo — not a real database, and not a source of real
        information about any company.
      </p>

      <section id="sample-data" className="mt-10">
        <h2 className="flex items-center gap-2 text-2xl font-extrabold">
          <Database className="h-6 w-6 text-accent" /> Sample data, only
        </h2>
        <p className="mt-3 leading-relaxed text-body">
          Every company, investor, person, funding amount, valuation and date on this site is
          fictional and invented for this demo. The directory holds {COMPANIES.length} sample
          companies, {INVESTORS.length} sample investors and {allRounds().length} sample funding
          rounds. Nothing here was copied from any real company database, and no real company
          profile, funding round or investor record is reproduced anywhere on this site.
        </p>
        <p className="mt-3 leading-relaxed text-body">
          Each profile page carries a “Sample data” label so the fictional nature of the content is
          visible wherever it appears. If you spot a name that resembles a real company or person,
          that is a coincidence of invented names — the data is made up.
        </p>
      </section>

      <section id="security" className="mt-10">
        <h2 className="flex items-center gap-2 text-2xl font-extrabold">
          <Lock className="h-6 w-6 text-accent" /> Security &amp; privacy, by design
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-body">
          <li>
            <strong>No accounts, no login, no user data.</strong> There is nothing to sign into and
            nothing about visitors is collected, stored or sent anywhere.
          </li>
          <li>
            <strong>No API keys, tokens or credentials</strong> exist anywhere in this site&apos;s code,
            configuration or documentation.
          </li>
          <li>
            <strong>No external services.</strong> The site makes no calls to any external API, loads
            no third-party scripts and uses no analytics or tracking of any kind.
          </li>
          <li>
            <strong>Search runs in your browser.</strong> The Discover page filters the local sample
            dataset on your own device; your search terms never leave the page.
          </li>
          <li>
            <strong>Fully static.</strong> The site is a set of pre-built pages with a local dataset.
            There is no server, no database and no form that submits anywhere.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-2 text-2xl font-extrabold">
          <Eye className="h-6 w-6 text-accent" /> Not affiliated with Crunchbase
        </h2>
        <p className="mt-3 leading-relaxed text-body">
          VentureScope is an unofficial design preview inspired by the company-database category. It
          is not affiliated with, endorsed by, or connected to Crunchbase or any other company
          database. The name, wordmark, copy and data are all original to this demo.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-2 text-2xl font-extrabold">
          <Search className="h-6 w-6 text-accent" /> What you can do here
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-body">
          <li>
            <Link href="/discover" className="font-bold text-accent-dark hover:underline">Discover</Link> —
            search and filter the sample companies by industry, stage, location and funding.
          </li>
          <li>
            <Link href="/companies" className="font-bold text-accent-dark hover:underline">Companies</Link> —
            open a profile to see its funding rounds, investors, team and timeline.
          </li>
          <li>
            <Link href="/investors" className="font-bold text-accent-dark hover:underline">Investors</Link> —
            see which fictional funds back which fictional companies.
          </li>
          <li>
            <Link href="/funding" className="font-bold text-accent-dark hover:underline">Funding</Link> and{" "}
            <Link href="/lists" className="font-bold text-accent-dark hover:underline">Lists</Link> —
            browse every sample round and the ranked lists computed from the sample data.
          </li>
        </ul>
      </section>
    </div>
  );
}
