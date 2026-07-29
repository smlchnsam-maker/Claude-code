# Backtest — QQQ/SPY Relative-Strength Rotation

Script: `rotation_backtest.py`. Raw run output: `output.log`. Both were actually executed
against the real data pulled in Stage 1 — no number below is estimated or invented.

## Rules

- **Signal**: at the close of day *t*, compute each ETF's trailing *L*-day return using only
  prices through day *t*.
- **Target for day *t*+1**: hold QQQ if QQQ's trailing *L*-day return > SPY's, else hold SPY.
- **No lookahead**: the signal computed at day *t* never sees day *t*+1's price; it's applied
  starting the next session.
- **Rebalance**: checked every day; a trade only fires when the target leg changes.
- Tested two lookbacks, **L=20** and **L=60**, side by side — not because one was picked after
  seeing which performed better, but *because* the Debate stage flagged lookback choice as a
  specific overfitting risk. Reporting only the flattering one would be exactly the mistake
  that flag warned about.

## Assumptions

- **Data**: `../data/qqq_daily.csv`, `../data/spy_daily.csv` — 100 trading days, 2026-03-05 to
  2026-07-28, unadjusted daily closes from Alpha Vantage (see `../01-research.md` for
  provenance/limitations).
- **Fees + slippage**: no broker was specified, so this uses a documented placeholder of
  **10 bps (0.10%) per switch**, applied on both the exit leg and the entry leg (see
  `SWITCH_COST_BPS` in the script). This is deliberately conservative for two of the most
  liquid ETFs on the market — replace it with your actual broker's commission + realistic
  slippage before trusting these numbers for anything beyond a structural check.
- The very first entry (once the signal first has enough history) is not charged a switch
  cost, since it isn't a "rotation," it's the initial position. The final open position is
  marked to the last available close, also without an exit cost, since it was never actually
  closed within this data window — flagged per-trade as `(still open at data end)`.

## Results (from actual run — see `output.log`)

### L=20 trailing-return lookback

| Metric | Value |
|---|---|
| Trades | 13 |
| Win rate | 38.5% (5W / 8L) |
| Avg win / avg loss | +4.18% / -0.76% |
| Profit factor | 3.44 |
| Max drawdown | -9.18% |
| Total return (100-day window) | **+14.60%** |

### L=60 trailing-return lookback

| Metric | Value |
|---|---|
| Trades | 2 |
| Win rate | 50.0% (1W / 1L) |
| Avg win / avg loss | +0.14% / -8.26% |
| Profit factor | 0.02 |
| Max drawdown | -8.58% |
| Total return (100-day window) | **-8.13%** |

### Benchmarks (buy & hold, same window, no costs)

| | Total return | Max drawdown |
|---|---|---|
| QQQ | +10.93% | -9.47% |
| SPY | +8.74% | -7.24% |

## Reading these numbers honestly

- **The two lookbacks disagree by 22.7 percentage points of total return on the same data.**
  L=20 beats both buy-and-hold benchmarks; L=60 loses to both, badly. That is the Debate
  stage's "lookback-window sensitivity" concern showing up directly in real output, not as a
  hypothetical. Nothing here validates one lookback as "correct" — it shows the rule is
  unstable to a parameter choice that has no principled anchor.
- **The L=20 result is dominated by one trade.** The 2026-04-10 → 2026-06-09 QQQ leg
  (+15.62%) is larger than the sum of all 12 other trades combined; strip it out and the
  remaining 12 trades net roughly breakeven-to-negative after costs. A result that rests on
  one holding period out of thirteen is not a validated edge.
- **L=60 effectively never traded.** With only 100 days of data and a 60-day lookback, there
  were only 2 completed legs — nowhere near enough to say anything statistically meaningful.
- Both variants' max drawdown is in the same range as simply buying and holding either ETF —
  the rotation rule is not obviously reducing drawdown risk in this window, which was one of
  the original bull-case claims to check.

## Caveats

- **Sample size and regime coverage are the binding constraint here, not the code.** 100 days
  is one down-up-down cycle (per Stage 1). Neither lookback variant has been tested through a
  genuine bear market, a rate-shock regime, or a multi-year sideways market — exactly the
  conditions where a concentration-rotation rule like this would be expected to matter most or
  least.
- This is in-sample by construction (the only data available was used both to observe the
  QQQ/SPY relationship in Stage 1 and to test the rule in Stage 3). No out-of-sample or
  walk-forward validation has been done. Do not treat either lookback's result as predictive.
- Costs are a placeholder (see Assumptions) — real results will differ once tied to an actual
  broker's fee schedule.
