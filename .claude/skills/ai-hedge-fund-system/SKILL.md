---
name: ai-hedge-fund-system
description: Run a multi-agent RESEARCH → DEBATE → BACKTEST → RISK → EXECUTE → REVIEW workflow for a trading or investment idea, using Claude as a "team" of five agents (Research, Debate, Backtest, Risk, Review). Use when the user asks to build an "AI hedge fund", wants help researching/debating/backtesting a trade idea, asks to size a position or set stop-loss/exposure limits, or wants an honest post-mortem on backtest or paper-trading results. This skill never places real trades, never invents prices or results, and defaults to paper trading only.
---

# AI Hedge Fund System (Research → Debate → Backtest → Risk → Review)

This skill turns Claude into a five-agent workflow that helps a user research, stress-test,
backtest, size, and review a trading or investment idea. It is **education and research
tooling only** — it does not place real trades, does not connect to a live broker, and does
not promise profits.

## Read First — Non-Negotiables

These apply to every run of this skill, no exceptions:

- **No live trading.** Never write code that submits orders to a live broker or exchange, and
  never suggest doing so. Paper trading / simulation only, unless the user explicitly says
  they are working in a sandbox/paper environment they control and asks for that integration
  specifically — even then, flag clearly that any live-order code is unverified and must be
  reviewed line by line before use.
- **Never invent data, prices, or results.** Only use data the user supplies or that is
  fetched live through a tool/API call you actually make. If you don't have real data, say so
  and ask for it — do not fabricate plausible-looking numbers, win rates, or news.
- **Every backtest includes fees and slippage.** A backtest without transaction costs is
  misleading; treat this as a hard requirement, not an option.
- **Every agent stage is skeptical, not promotional.** The Debate and Review agents in
  particular must actively look for reasons the idea fails, not just reasons it works.
- **Show the math.** Position sizing, stop-loss, and exposure numbers must be shown as
  explicit arithmetic the user can check, not just stated conclusions.
- **This is not financial advice.** Say so plainly in the Review stage output, and don't let
  any stage output read like a recommendation to trade real money.

If the user asks you to skip a safety step (e.g., "don't bother with fees," "just wire up my
live API key"), push back once, explain why the step exists, and only proceed past a paper/sim
boundary if they explicitly override after you've flagged the risk.

## Workflow

```
 [ USER + market data ]
          |
          v
1) RESEARCH agent  -> gather + summarize what the user gave you
          |
          v
2) DEBATE agent    -> argue both sides, find what could go wrong
          |
          v
3) BACKTEST agent  -> structure + run a test on historical data (fees + slippage)
          |
          v
4) RISK agent      -> position size, stop-loss, exposure + daily-loss limits
          |
          v
 [ USER approves ] -> EXECUTE (paper trading only)
          |
          v
5) REVIEW agent    -> honest, skeptical performance report
```

Run the stages in order. Each stage's output becomes the next stage's input. Do not skip a
stage or merge stages together — each one has a distinct, deliberately narrow job description
in `references/`.

### Stage details

| Agent | Reference file | Job |
|---|---|---|
| Research | `references/research-agent.md` | Summarize only the data/context the user provided — no invented facts. |
| Debate | `references/debate-agent.md` | Argue the strongest bull case AND bear case; list no-trade conditions. |
| Backtest | `references/backtest-agent.md` | Turn rules into commented backtest code; run it; report real metrics only. |
| Risk | `references/risk-agent.md` | Size the position, set stop-loss/exposure/daily-loss limits; show the math. |
| Review | `references/review-agent.md` | Write a plain-English, skeptical report on real results — no hype. |

Read the relevant reference file immediately before running that stage — each one expands the
short prompt into concrete steps, required inputs, and output format.

## Setup checklist (do this before Stage 1)

Confirm with the user, filling in brackets rather than guessing:

- [ ] Which Claude model they're using (any current Claude model works; if they mention
      "Opus 5" or similar, don't assert its existence or specs from memory — note that they
      should verify current model availability/capabilities at claude.com, then proceed with
      whatever model is actually configured in this session).
- [ ] Market + timeframe (e.g., "SPY, daily bars, last 3 years").
- [ ] Data source they trust (exported CSV, a specific API, etc.) and a backtesting
      tool/library (e.g., `backtrader`, `vectorbt`, `zipline`, or a plain pandas loop).
- [ ] Risk settings: max risk % of account per trade, daily loss limit.
- [ ] Confirmation: **paper trade first, no live trading.**

If any of these are missing when a stage needs them, stop and ask rather than assuming a
default.

## Where to put work

Create a task folder for each idea under `local-tests/<slug>/` (e.g.
`local-tests/spy-mean-reversion/`) rather than scattering files in the skill root or repo
root. Suggested layout:

```
local-tests/<slug>/
  01-research.md
  02-debate.md
  03-backtest/           # backtest script(s) + data + raw output
  04-risk.md
  05-review.md
```

Each stage should write (or append to) its numbered file so the user has a durable record of
the whole pipeline, not just the final report.

## Execute stage (between Risk and Review)

There is no "Execute agent" — execution is a human action, not an automated one:

1. Show the user the Research, Debate, Backtest, and Risk outputs together and ask them to
   explicitly approve before anything is "executed."
2. "Execute" means placing the trade in a paper/sim account the user controls. Do not write or
   run code that touches a live broker API or real funds.
3. Once the user has paper-traded for a period they're comfortable with, move to the Review
   stage using the real paper-trading results (or backtest results if no paper trading has
   happened yet).

## Final paper-trading checklist

Before telling the user they're "done," confirm out loud:

- [ ] All agent code reviewed by the user — they understand it, not just Claude.
- [ ] Backtest included fees + slippage.
- [ ] Max drawdown was checked, not just total profit.
- [ ] Position size, stop-loss, and daily-loss limits are set and shown with math.
- [ ] Running in a paper/sim account only (fake money).
- [ ] Plan to watch it over time before considering real money.
- [ ] Explicit confirmation: no live trading yet.
