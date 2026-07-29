# Research — QQQ / SPY, Daily Bars

## Source data

Fetched live via the Alpha Vantage MCP connector (`TIME_SERIES_DAILY`, `outputsize=compact`)
on 2026-07-29. This is Alpha Vantage's free-tier daily endpoint, which caps at the **100 most
recent trading days**; `outputsize=full` (20+ years) and the dividend/split-adjusted endpoint
(`TIME_SERIES_DAILY_ADJUSTED`) both returned `rate_limit` / premium-required errors on this
key, so the underlying prices here are **unadjusted** close/open/high/low/volume.

- `data/qqq_daily_compact.json`, `data/qqq_daily.csv` — QQQ, 2026-03-05 to 2026-07-28 (100 sessions)
- `data/spy_daily_compact.json`, `data/spy_daily.csv` — SPY, 2026-03-05 to 2026-07-28 (100 sessions)

All numbers below are computed directly from these files (see the Python snippet run to
produce them) — nothing here is estimated or recalled from training data.

## Trend

| | First close (3/5) | Last close (7/28) | Period return | Max close | Min close |
|---|---|---|---|---|---|
| QQQ | 608.91 | 675.49 | **+10.93%** | 746.16 (6/2) | 558.28 (3/30) |
| SPY | 681.31 | 740.86 | **+8.74%** | 759.57 (6/2) | 631.97 (3/30) |

Both ETFs: sharp low on **2026-03-30**, rally to a high on **2026-06-02/03**, then a
pullback into late July. Over the full 100-day window QQQ outperformed SPY (+10.93% vs
+8.74%), consistent with QQQ's higher-beta tech tilt amplifying the recovery leg.

**But the most recent stretch inverted that.** Trailing returns as of 2026-07-28:

| Lookback | QQQ | SPY | QQQ leading? |
|---|---|---|---|
| 20 trading days | **-6.71%** | **-0.02%** | No |
| 60 trading days | **+1.16%** | **+3.09%** | No |

QQQ has underperformed SPY on both a 20-day and 60-day trailing basis as of the latest data
point — it fell further from its June 2 peak (-9.5% off high) than SPY did (-2.5% off high).
**If the relative-strength rotation rule from the Debate stage were live today, it would
currently be signaling "hold SPY," not "hold QQQ."**

## Key levels

- QQQ: recent swing low **558.28** (3/30 close) / **555.60** (3/30 intraday low); recent
  swing high **746.16** (6/2 close) / **748.65** (6/3 intraday high).
- SPY: recent swing low **631.97** (3/30 close) / **629.28** (3/30 intraday low); recent
  swing high **759.57** (6/2 close) / **760.40** (6/2 intraday high).
- Both ETFs bottomed and topped on effectively the same two days — confirms the two are
  moving together at the macro/regime level, not diverging on idiosyncratic drivers.

## Relative-strength / correlation (computed, not assumed)

- QQQ/SPY price ratio: **0.8937** (3/5) → **0.9118** (7/28), range **0.8834–0.9918** over
  the window.
- Daily-return correlation over the full 100-day window: **0.9149**.

This is a direct, data-backed confirmation of the Debate stage's bear-case assumption that
QQQ and SPY are highly correlated — a 0.91 daily-return correlation leaves relatively little
room for a "rotation" signal to be anything but noisy at short lookbacks.

## Relevant news / context

None fetched — no news/fundamental source was queried this run. If macro/news context matters
for the Debate or Risk stages (e.g., events near 2026-07-28), that should be a separate,
explicit fetch, not inferred from price action alone.

## Gaps / caveats

- **Sample size: 100 trading days (~4.5 months), not the 5-year window from the original
  setup checklist.** Free-tier Alpha Vantage caps daily history at 100 bars; a real backtest
  needs a longer, multi-regime window (the Debate stage flagged "dominated by one or two big
  trend runs" as a specific failure condition — this dataset covers essentially one full
  down-up-down cycle, which is not enough to check that).
- **Unadjusted prices.** No dividend/split adjustment. Over ~4.5 months this has a small
  effect for QQQ/SPY (both pay modest quarterly dividends, no splits pending), but it should
  not be treated as adjusted-total-return data.
- To extend history, options are: a paid Alpha Vantage tier, a different data source/API key,
  or a user-supplied CSV with a longer range.
