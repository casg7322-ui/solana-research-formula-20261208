# The Daily Solana Research Formula

[![make.fun bounty](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/casg7322-ui/solana-research-formula-20261208/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/casg7322-ui/solana-research-formula-20261208/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard)

Bounty: https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f

A 599-character daily Solana research workflow: timed data pulls, a hard
quantitative token screen, scored ACT/WATCH alerts with dedup, next-day
grading, and fail-loud behaviour when data goes missing.

## The formula

> 1 UTC 00:05,06:00,+2h recheck: Helius tx/holders; DexScreener pairs/liq; Birdeye/GMGN flow; Jupiter price; Pyth regime; X min_faves:50 sent.
> 2 Screen mint/freeze revoked; top10<25%; liq≥$50k↑; vol/liq.5-3; smart>$10k/24h,≥3 wallets; social needs onchain. ≤5.
> 3 Claude score+summary(cap$2/d): ACT≥75,WATCH≥55; alert:liq,top10%,flow,invalidation.
> 4 ACT→Telegram+Slack; WATCH→06:30 digest. Dedup token+rule/6h unless tier↑.
> 5 Log+grade D+1; quiet:NO SIGNAL; violent SOL±8%/1h recheck15m,thr+20%,cap5.
> 6 429→exp backoff×3; stale>15m flag; ≥2 dead→PagerDuty DATA BLIND; no missing-data alerts; cache+cap.

## Threshold rationale

- **Timing (00:05, 06:00 UTC, +2h rechecks):** 00:05 catches the UTC day
  rollover (24h windows reset cleanly), 06:00 precedes the EU/US session
  build-up, and 2-hour rechecks catch intraday breakouts without burning
  API quota on minute-level polling.
- **Named stack, one job each:** Helius RPC supplies transactions and holder
  distribution (the screen's raw material); DexScreener supplies pair and
  liquidity state; Birdeye/GMGN supply smart-money flow labels; Jupiter is
  the independent price/route sanity check against DexScreener quotes; Pyth
  sets the SOL market regime so token signals are read in context; X search
  with `min_faves:50` filters sentiment to posts with real engagement
  instead of bot noise. Claude scores and summarises the shortlist under a
  hard $2/day cap, so the LLM can never become the cost centre.
- **Mint/freeze authority revoked:** non-negotiable safety gate — a live
  mint or freeze authority means supply or balances can change under you.
- **Top-10 holders <25%:** above that, a handful of wallets can dump the
  float; below it, exit liquidity is plausible.
- **Liquidity ≥$50k and rising (↑):** $50k is the floor for entering/exiting
  without dominating the pool, and rising liquidity separates accumulation
  from a static, possibly seeded-and-abandoned pool.
- **Volume/liquidity 0.5–3:** below 0.5 the token is dead (no real trading);
  above 3 the volume is likely wash trading relative to pool depth. The
  band keeps only organically traded tokens.
- **Smart-money net buy >$10k/24h from ≥3 wallets:** $10k is large enough to
  be deliberate on Solana memecoin scale, and requiring ≥3 distinct wallets
  blocks a single wallet painting fake "smart" flow.
- **Social spike counts only with onchain confirmation:** X attention alone
  is purchasable; it only matters when holders/flow/liquidity move with it.
- **Shortlist ≤5:** forces ranking discipline and keeps the daily read
  humanly reviewable; everything else is noise by definition.
- **ACT ≥75 / WATCH ≥55:** ACT is reserved for high-conviction confluence
  (screen pass + strong flow + regime support) to protect precision; WATCH
  keeps developing setups visible without interrupting anyone.
- **Alert payload (liquidity, top10%, flow, invalidation):** every alert is
  falsifiable on arrival — the reader sees exit capacity, concentration
  risk, the flow that triggered it, and the level that proves it wrong.
- **Routing + dedup:** ACT goes to Telegram+Slack immediately, WATCH waits
  for the 06:30 digest. One alert per token+rule per 6h unless the tier
  rises, so a persistent signal cannot spam and a genuine escalation is
  never suppressed.
- **Log + grade D+1:** every alert is graded against next-day outcome,
  turning the formula into a measurable precision loop instead of a vibe.
- **Quiet day = "NO SIGNAL":** an explicit empty report, never filler
  picks; silence with a label is information, invented signals are not.
- **Violent day (SOL ±8%/1h):** rechecks tighten to 15 minutes, thresholds
  rise 20% (volatility inflates every metric), and alerts cap at 5 so a
  market-wide flush cannot flood the channel with correlated noise.
- **Failure behaviour:** 429s get exponential backoff ×3; data older than
  15 minutes is flagged stale rather than silently trusted; ≥2 dead feeds
  triggers a loud PagerDuty "DATA BLIND" page; no alert is ever sent on
  missing data (fail safe, not fail silent); caching plus API/LLM cost
  caps keep a bad week from becoming a bill.

## Run it

Requires Node.js 22.18+ (or 24+).

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` is deterministic (no network, clock, or randomness), validates
the 1–600 character gate before writing, and writes only
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

---

Built for make.fun. Join via my referral: https://make.fun/r/e0ar5hn0
