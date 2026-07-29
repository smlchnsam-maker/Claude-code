# Debate — QQQ vs SPY Relative-Strength Rotation

> Note: Stage 1 (Research) has not run against real price data yet — live/historical data
> fetches were blocked by this session's network policy (see setup notes). This debate is
> therefore built on the *structural* characteristics of QQQ and SPY (index composition,
> known overlap, known behavior in past regimes) rather than a specific current price/trend
> reading. Treat it as a pre-data sanity check, not a substitute for Stage 1. Once real data
> is available, re-run Research and revisit this debate for anything that assumed a "typical"
> market condition.

## The idea being debated

Hold QQQ (Nasdaq-100) when it's showing stronger relative momentum than SPY (S&P 500);
rotate into SPY (or cash) when it isn't.

## Bull case

- **QQQ is effectively a leveraged, concentrated bet on the strongest secular growth names in
  SPY.** The Nasdaq-100 is a subset of large-cap growth/tech names that are also mostly in the
  S&P 500 — so rotating into QQQ during strength is a way to overweight the market's highest-
  momentum segment without picking individual stocks.
- **Momentum/trend-following has real, long-documented empirical support** across asset
  classes and time periods (this is one of the most replicated findings in quant finance) —
  it's not a fringe idea. A relative-strength rule between two liquid, cheap, tax-efficient
  ETFs is a low-friction way to implement it.
- **Low implementation cost relative to stock-picking momentum strategies.** Two liquid ETFs,
  tight spreads, no single-stock idiosyncratic risk (earnings gaps, delistings, etc.).
- **Regime capture.** In sustained growth/tech-led bull phases, QQQ has historically
  outrun SPY by a wide margin; the rule is designed to capture exactly that stretch and get
  out when leadership rotates back to value/defensives.

## Bear case

- **QQQ and SPY are not two diversified assets — they're highly overlapping.** QQQ's
  constituents are mostly also top-10 holdings in SPY (mega-cap tech). "Rotating" between them
  is really a leverage/concentration dial on the same handful of stocks (Apple, Microsoft,
  Nvidia, Amazon, etc.), not true diversification. The bear case for QQQ concentration risk is
  therefore also a bear case for a large chunk of SPY.
- **High correlation means thin edge, high cost.** Because the two are so correlated most of
  the time, the relative-strength spread that triggers a "rotation" signal is often noisy
  relative to the underlying moves — a classic setup for whipsaws: switching back and forth on
  noise, each switch paying the bid/ask spread and, in a taxable account, realizing gains/losses.
- **Concentration risk in QQQ cuts both ways.** The same mega-cap tech weighting that drives
  QQQ's outperformance in growth phases (AI-led rallies, low-rate environments) drives sharper
  drawdowns when that leadership reverses (2000 dot-com, 2022 rate-hike cycle) — exactly the
  regime where a lagging momentum signal could keep you in QQQ into the downturn before the
  rule flips.
- **Lookback-window sensitivity.** "Relative momentum" isn't a single well-defined thing — a
  20-day vs. 60-day vs. 120-day lookback can produce meaningfully different signals and trade
  frequency. This is a well-known overfitting trap: if a lookback is chosen because it performs
  best on the test data, that's not a validated edge, it's curve-fitting (this must be checked
  explicitly in the Backtest stage).
- **No true "safe" leg.** Unlike a rotation into bonds or cash during risk-off periods, rotating
  into SPY from QQQ is still a ~100% equity position — this rule reduces concentration risk
  somewhat but does not reduce market/beta risk at all.

## Failure conditions

Concrete situations that would invalidate this specific implementation of the idea:

- The relative-strength signal flips direction more than roughly once every few weeks on
  average (excess switching) — a sign the lookback window is too short/noisy for the fee and
  slippage cost to be worth paying.
- Backtested performance is dominated by one or two multi-month trend runs (e.g., 2020–2021 or
  2023 AI rally) with flat-to-negative results outside those windows — a sign this is a
  regime-specific result, not a durable edge.
- Turning on transaction costs and realistic slippage (per the Non-Negotiables in this skill)
  erases most or all of the apparent edge versus a static QQQ/SPY split or buy-and-hold SPY.
- Max drawdown during known tech-led drawdown periods (e.g., 2000–2002, 2022) is not
  meaningfully better than holding QQQ outright — meaning the rule isn't actually managing the
  concentration risk it's meant to manage.

## No-trade conditions

Situations where the right move is to sit out a rotation signal, not act on it:

- The relative-strength spread between QQQ and SPY is inside a narrow "noise band" close to
  zero — a marginal signal isn't worth a transaction-cost-bearing switch.
- A major scheduled macro event (FOMC decision, CPI print, mega-cap earnings cluster) falls
  inside the switch window, where a large single-day gap could invalidate the signal that
  triggered the switch in the first place.
- The account is already near its exposure limit for concentrated tech/growth risk from other
  holdings — adding QQQ would breach the Risk stage's exposure limits regardless of the signal.

## Honest read

This is a **genuinely two-sided debate, but the bear case has the structural high ground.**
The bull case rests on a real, well-documented phenomenon (momentum), but the specific
implementation — rotating between two highly-correlated, overlapping ETFs — means the
strategy is mostly a concentration/leverage dial rather than a diversification or risk-reducing
mechanism. The idea is worth backtesting rigorously (that's the whole point of the next stage),
but going in, the most likely failure modes are (1) fee/slippage drag from over-switching on a
too-short lookback, and (2) a backtest that looks good only because it's dominated by one or
two big tech-led trend runs. Both must be checked explicitly in Stage 3, not glossed over.
