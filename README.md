# VentureScope — demo company directory

An unofficial design preview inspired by the company-database category (Crunchbase-style
structure: discover/search, company profiles, funding rounds, investors, lists, news).
Built as a static Next.js site with **fictional sample data only**.

## What it is

- **Homepage** — hero search, trending companies, recent funding highlights, top investors,
  browse by industry, news teaser.
- **Discover** (`/discover`) — client-side search and filters (industry, stage, location,
  total funding) over the sample companies. Runs entirely in the browser.
- **Company profiles** (`/companies/[slug]`) — 12 fictional companies, each with overview,
  funding-rounds table, investors, team and timeline.
- **Investor profiles** (`/investors/[slug]`) — 6 fictional investors with portfolios.
- **Funding** (`/funding`), **Lists** (`/lists`), **News** (`/news`), **About** (`/about`).

## Sample data only

Every company, person, funding amount, valuation and date in `lib/data.ts` is fictional and
invented for this demo. Nothing was copied from Crunchbase or any real company database.
Each profile page is labelled “Sample data”, and the footer carries the non-affiliation
disclaimer. Do not present anything on this site as real.

## Security

- No API keys, tokens, passwords or credentials anywhere in the code, config or docs.
- No external API calls, no third-party scripts, no analytics or tracking.
- No accounts, no login, no user-data collection; search/filter is client-side only.
- No form submits anywhere. Fully static export (`output: "export"`).
- `robots.txt` disallows all crawling, and pages carry `noindex, nofollow`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export in out/
```

## Stack

Next.js 16.5 (App Router), React 19, TypeScript, Tailwind CSS v4, lucide-react.
