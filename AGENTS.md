<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## VentureScope rules (binding)

- **Sample data only.** Every company, person, amount, valuation and date is fictional.
  Never add real company, investor or funding data. Never copy text, logos or images from
  crunchbase.com or any real database.
- **Security first.** No API keys, tokens, passwords or credentials anywhere. No external API
  calls, no third-party scripts/CDNs, no analytics/tracking, no accounts/login, no user-data
  collection, no form that submits anywhere. All data is local static sample data in `lib/data.ts`.
- **Private preview.** `robots.ts` disallows all; layout metadata is `noindex, nofollow`.
  Do not remove either.
- **Static export.** `output: "export"` in `next.config.ts`. Dynamic routes must use
  `generateStaticParams` with `export const dynamic = "force-static"`. `params` is a Promise
  in Next.js 16.5 — always `await` it.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
