"""
QQQ/SPY relative-strength rotation backtest.

Rule:
  - At the close of day t, compute each ETF's trailing L-day return
    (close[t] / close[t-L] - 1), using only data available through day t.
  - Target holding for day t+1: QQQ if QQQ's trailing L-day return > SPY's,
    else SPY. No lookahead: the signal never uses day t+1's price.
  - Rebalance check happens every day; a trade only fires when the target
    leg actually changes (holding the same ETF two days running costs
    nothing extra).
  - First L days have no signal (insufficient trailing history) and are
    excluded from the P&L — flagged explicitly in the summary, not silently
    dropped.

Data: local CSVs pulled live from Alpha Vantage (see ../01-research.md for
provenance). Free-tier cap = 100 trading days (2026-03-05 to 2026-07-28),
so this is a small-sample, single-regime test -- see 03-backtest/summary.md
for why that matters before trusting these numbers.

Costs: no broker was specified, so this uses a documented placeholder of
10 bps (0.10%) of position value per switch, covering commission + slippage
combined for both legs of the trade (sell old ETF, buy new ETF). This is a
conservative placeholder for two of the most liquid ETFs in existence with
commission-free, sub-penny-spread execution at most retail brokers today --
adjust SWITCH_COST_BPS to your actual broker before trusting the output.
"""

import csv
import statistics

SWITCH_COST_BPS = 10  # placeholder — see module docstring; override with real broker costs


def load_closes(path):
    rows = []
    with open(path) as f:
        for row in csv.DictReader(f):
            rows.append((row["date"], float(row["close"])))
    rows.sort(key=lambda r: r[0])
    return rows


def trailing_return(closes_by_date, dates, i, lookback):
    if i - lookback < 0:
        return None
    d_now, d_then = dates[i], dates[i - lookback]
    return closes_by_date[d_now] / closes_by_date[d_then] - 1.0


def run_backtest(lookback, qqq_by_date, spy_by_date, dates):
    """Returns (trade_list, equity_curve). Each trade is a dict with
    entry_date, exit_date, symbol, entry_price, exit_price, net_return."""
    trades = []
    equity_curve = [(dates[0], 1.0)]
    equity = 1.0
    holding = None       # 'QQQ' or 'SPY'
    entry_price = None
    entry_date = None

    prices = {"QQQ": qqq_by_date, "SPY": spy_by_date}

    for i in range(1, len(dates)):
        d = dates[i]
        prev_d = dates[i - 1]

        # Decide target based on signal computed at the PREVIOUS close (no lookahead).
        qqq_ret = trailing_return(qqq_by_date, dates, i - 1, lookback)
        spy_ret = trailing_return(spy_by_date, dates, i - 1, lookback)

        if qqq_ret is None or spy_ret is None:
            equity_curve.append((d, equity))
            continue  # still in warm-up, no signal yet

        target = "QQQ" if qqq_ret > spy_ret else "SPY"

        if holding is None:
            # First signal available: enter target leg at previous close (no cost modeled
            # for the initial entry — only switches thereafter incur cost).
            holding = target
            entry_price = prices[holding][prev_d]
            entry_date = prev_d

        if target != holding:
            # Close out current leg at previous close, realize the trade.
            exit_price = prices[holding][prev_d]
            gross_return = exit_price / entry_price - 1.0
            net_return = gross_return - (SWITCH_COST_BPS / 10000.0)  # cost of exiting this leg
            equity *= (1 + net_return)
            trades.append({
                "symbol": holding,
                "entry_date": entry_date,
                "exit_date": prev_d,
                "entry_price": entry_price,
                "exit_price": exit_price,
                "net_return": net_return,
            })
            # Enter new leg, paying entry cost too.
            holding = target
            entry_price = prices[holding][prev_d] * (1 + SWITCH_COST_BPS / 10000.0)
            entry_date = prev_d

        # Mark equity to market using today's close vs entry.
        today_val = equity * (prices[holding][d] / entry_price)
        equity_curve.append((d, today_val))

    # Close final open position at the last available close.
    if holding is not None:
        exit_price = prices[holding][dates[-1]]
        gross_return = exit_price / entry_price - 1.0
        net_return = gross_return  # no switch cost on a mark-to-market close, not a real exit
        trades.append({
            "symbol": holding,
            "entry_date": entry_date,
            "exit_date": dates[-1],
            "entry_price": entry_price,
            "exit_price": exit_price,
            "net_return": net_return,
            "open_at_end": True,
        })

    return trades, equity_curve


def max_drawdown(equity_curve):
    peak = equity_curve[0][1]
    mdd = 0.0
    for _, v in equity_curve:
        peak = max(peak, v)
        dd = (v / peak) - 1.0
        mdd = min(mdd, dd)
    return mdd


def summarize(name, trades, equity_curve, warmup_days):
    print(f"\n=== {name} (warm-up: first {warmup_days} days excluded) ===")
    print(f"Trades (completed switches + final mark): {len(trades)}")
    if not trades:
        print("No trades — signal never had enough history to fire, or never flipped.")
        return
    wins = [t["net_return"] for t in trades if t["net_return"] > 0]
    losses = [t["net_return"] for t in trades if t["net_return"] <= 0]
    win_rate = len(wins) / len(trades) * 100
    avg_win = statistics.mean(wins) * 100 if wins else 0.0
    avg_loss = statistics.mean(losses) * 100 if losses else 0.0
    gross_profit = sum(wins)
    gross_loss = -sum(losses)
    profit_factor = (gross_profit / gross_loss) if gross_loss > 0 else float("inf") if gross_profit > 0 else 0.0
    mdd = max_drawdown(equity_curve) * 100
    total_return = (equity_curve[-1][1] - 1) * 100

    print(f"Win rate: {win_rate:.1f}%  ({len(wins)}W / {len(losses)}L)")
    print(f"Avg win: {avg_win:+.2f}%   Avg loss: {avg_loss:+.2f}%")
    print(f"Profit factor: {profit_factor:.2f}")
    print(f"Max drawdown: {mdd:.2f}%")
    print(f"Total return over backtest window: {total_return:+.2f}%")
    for t in trades:
        flag = " (still open at data end)" if t.get("open_at_end") else ""
        print(f"  {t['entry_date']} -> {t['exit_date']}  {t['symbol']:4s}  "
              f"{t['entry_price']:.2f} -> {t['exit_price']:.2f}  net {t['net_return']*100:+.2f}%{flag}")


if __name__ == "__main__":
    qqq_rows = load_closes("../data/qqq_daily.csv")
    spy_rows = load_closes("../data/spy_daily.csv")
    qqq_by_date = dict(qqq_rows)
    spy_by_date = dict(spy_rows)
    dates = [d for d, _ in qqq_rows]
    assert dates == [d for d, _ in spy_rows], "QQQ/SPY date index mismatch"

    for lookback in (20, 60):
        trades, curve = run_backtest(lookback, qqq_by_date, spy_by_date, dates)
        summarize(f"Rotation, {lookback}-day lookback", trades, curve, lookback)

    # Benchmarks: buy-and-hold each leg over the identical window, no costs (never switches).
    for sym, rows in (("QQQ", qqq_rows), ("SPY", spy_rows)):
        first_c, last_c = rows[0][1], rows[-1][1]
        bh_return = (last_c / first_c - 1) * 100
        closes = [c for _, c in rows]
        peak = closes[0]
        mdd = 0.0
        for c in closes:
            peak = max(peak, c)
            mdd = min(mdd, (c / peak) - 1)
        print(f"\n=== Buy & hold {sym} (benchmark, full 100-day window) ===")
        print(f"Total return: {bh_return:+.2f}%   Max drawdown: {mdd*100:.2f}%")
