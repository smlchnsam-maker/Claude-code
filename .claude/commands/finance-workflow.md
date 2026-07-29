---
description: Run the full equity workflow — screen counters, then fundamental + earnings + technical analysis, then a buy/hold/sell recommendation.
argument-hint: [market/sector or tickers] [optional screening criteria]
---

Run the end-to-end equity research workflow for: $ARGUMENTS

Follow these stages in order, using the Agent tool to invoke the named subagent at each stage. Do not skip a stage or merge them. Pass each stage's output forward as context to the next stage's agent(s).

**Stage 1 — Screening (`market-researcher` agent)**
Invoke `market-researcher` with the market/sector/criteria from the request (or the explicit ticker list, if the user already gave one — in that case still run this stage briefly to sanity-check the list and note any red flags, rather than skipping it). Get back a ranked shortlist of counters.

If the user supplied explicit tickers and wants to skip screening entirely, honor that and proceed straight to Stage 2 for those tickers, noting screening was skipped at their request.

**Stage 2 — Fundamental leg, per shortlisted counter**
For each counter carried forward from Stage 1 (or the user's explicit tickers), invoke both:
- `equity-research-analyst` for fundamental analysis (business quality, financials, valuation, balance sheet)
- `earnings-reviewer` for the latest earnings print and guidance read

These two can run independently per counter. If the shortlist is long, prioritize the top-ranked counters first and say so, rather than silently dropping names.

**Stage 3 — Technical analysis + recommendation (`financial-analyst` agent)**
For each counter, invoke `financial-analyst`, passing it the Stage 2 outputs (fundamental report + earnings review) so it can perform technical analysis and synthesize all three legs into a final BUY / HOLD / SELL call with conviction, horizon, key levels, and risks.

**Final output**
Present a consolidated summary across all analyzed counters:
- Table: Ticker | Fundamental verdict | Earnings signal | Technical read | Final call (Buy/Hold/Sell) | Conviction
- Then the full per-counter reports below it, in Stage 1 → 2 → 3 order, so the reasoning chain is traceable
- Note explicitly that this is analysis output, not personalized financial advice

If any stage lacked verifiable data, flag it in the summary rather than silently filling gaps.
