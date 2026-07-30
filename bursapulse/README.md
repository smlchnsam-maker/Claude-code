# BursaPulse (prototype)

A MoneyTALK-style digest site scoped to the Malaysia market (Bursa Malaysia),
built to validate the product UX before investing in a real data pipeline.
Next.js (App Router) + TypeScript + Tailwind.

## Structure

- **Reports** (`/reports`) — chronological digest feed, mirrors MoneyTALK's 报告 tab.
- **Companies** (`/companies`) — profile pages for a starter set of KLCI / FBM70 names.
- **Industries** (`/industries`) — the 10 FTSE Bursa Malaysia sector pages, each
  rolling up its companies and digests.

## Content status

Digests live in `src/data/digests.ts`. Each one has a `verified` flag:

- **`verified: true`** ("Sourced" badge) — grounded in real, cited reporting
  (currently: Maybank, Public Bank and CIMB's most recent quarterly results).
  Every verified digest carries a `sources` array of the articles it was
  built from, rendered at the bottom of the digest page.
- **No `verified` flag** — placeholder/sample copy for UX testing only, not
  real financial information. The banner at the top of every page flags this
  distinction.

Company and industry data (`companies.ts`, `industries.ts`) is real (actual
tickers, actual FTSE Bursa Malaysia sector taxonomy) even where the digests
about them are still placeholders.

## Why there's no live scraper yet

This prototype was built inside a sandboxed Claude Code session whose network
policy blocks outbound requests to arbitrary domains (confirmed: even
`curl https://example.com` and `WebFetch` on Wikipedia return 403 — only
`WebSearch`, npm/PyPI, and GitHub/Anthropic get through). That rules out
scraping Bursa Malaysia's announcements pages directly from this environment.

The verified digests above were produced by using `WebSearch` to pull real,
cited secondary reporting (The Edge Malaysia, Bernama, BusinessToday, CIMB's
own newsroom, etc.) and summarizing it by hand — a workable substitute for a
handful of digests, but not a pipeline.

**To build the real pipeline, this needs to run somewhere with normal
outbound network access** (a small server, a scheduled GitHub Action, or
locally) with roughly this shape:

1. **Ingest** — poll Bursa Malaysia's public company announcements
   (`bursamalaysia.com/market_information/announcements/company_announcement`)
   for the tracked ticker list, or request API access from Bursa directly
   (see `API Services` under Bursa Malaysia Depository Services) rather than
   scraping. Check Bursa's Terms of Use before scraping at any volume.
2. **Extract** — parse each announcement's PDF/HTML into plain text.
3. **Summarize** — call an LLM (e.g. the Claude API) to turn the raw filing
   into a digest in the same shape as `Digest` in `src/lib/types.ts`,
   including a `sources` citation back to the original filing URL.
4. **Publish** — write the generated digest into the data layer (swap the
   static `digests.ts` array for a database/CMS once this goes beyond a
   prototype) and mark it `verified: true`.

Same shape applies to news-derived digests, substituting an RSS/news source
for step 1.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npx eslint src   # lint
```
