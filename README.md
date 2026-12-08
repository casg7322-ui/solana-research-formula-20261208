# The Daily Solana Research Formula

[![make.fun bounty](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/casg7322-ui/solana-research-formula-20261208/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/casg7322-ui/solana-research-formula-20261208/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard)

Bounty: https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f

A 595-character daily Solana research workflow: an ordered regime-first
daily check, a hard quantitative token screen, scored ACT/WATCH alerts
with dedup, next-day grading against a precision target, and fail-loud
behaviour when data goes missing.

## The formula

> 00:00 UTC +q2h rescan
> 1 Regime SOL+F&G (Pyth/Jupiter)
> 2 Scan DexScreener+Helius: mint/freeze revoked, top10<25%, liq>=$50k rising, vol/liq .5-3
> 3 Flow GMGN/Birdeye net>$10k/24h >=3 wallets; X min_faves:50 only if onchain confirms
> Score liq30 flow30 holders25 social15. ACT>=75 +2 families; WATCH 55-74
> ACT->TG+Slack: liq,top10%,flow; kill liq-20%/top10>25%/flip. WATCH->06:30 digest
> Dedup 1/token/6h unless tier up; max5/day
> Quiet Sun: NO SIGNAL. Violent SOL+-8%/1h: 15m rescan, thr+20%
> Grade D+1, wkly retune ACT precision>=60%. 429 backoffx3; stale>15m; 2+ down=DATA BLIND, no alert on missing

## Threshold rationale

- **Order (00:00 UTC, then q2h rescan):** the day starts at the UTC
  rollover so 24h windows reset cleanly, and the three checks always run
  in the same order — regime first, then the pair/onchain scan, then
  smart-money flow and social — so a token signal is never read before
  the market context that frames it. Rescans every 2 hours catch
  intraday breakouts without burning API quota on minute-level polling.
- **Named stack, one job each:** Pyth/Jupiter set the SOL regime
  (trend plus Fear & Greed) in step 1; DexScreener supplies pair and
  liquidity state and Helius RPC supplies transactions and holder
  distribution in step 2; GMGN/Birdeye supply smart-money flow labels in
  step 3; X search with `min_faves:50` filters sentiment to posts with
  real engagement instead of bot noise, and it only counts when the
  onchain data confirms it.
- **Mint/freeze authority revoked:** non-negotiable safety gate — a live
  mint or freeze authority means supply or balances can change under you.
- **Top-10 holders <25%:** above that, a handful of wallets can dump the
  float; below it, exit liquidity is plausible.
- **Liquidity ≥$50k and rising:** $50k is the floor for entering/exiting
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
- **Score inputs (liq30 flow30 holders25 social15):** the 0–100 score is
  weighted liquidity 30, smart-money flow 30, holder distribution 25, and
  social 15. Liquidity and flow dominate because they measure exit
  capacity and real conviction; social is deliberately the smallest weight
  because attention is purchasable.
- **ACT ≥75 + 2 families / WATCH 55–74:** a high score alone never
  triggers ACT — at least two independent signal families (liquidity,
  flow, holders, social) must agree, so one hot metric cannot
  manufacture conviction. The WATCH band is closed at 74 so the tiers
  never overlap: 55–74 is watched, 75+ with confluence is acted on.
- **Alert payload + concrete invalidation:** every alert carries liquidity,
  top10%, and flow, plus a falsifiable invalidation — liquidity down 20%,
  top-10 concentration above 25%, or smart flow flipping. The reader sees
  exit capacity, concentration risk, the triggering flow, and exactly what
  proves the call wrong.
- **Routing + dedup:** ACT goes to Telegram+Slack immediately, WATCH waits
  for the 06:30 digest. One alert per token per 6h unless the tier
  rises, and at most 5 ACT alerts per day, so a persistent signal cannot
  spam and a genuine escalation is never suppressed.
- **Grade D+1, weekly retune, ACT precision ≥60%:** every alert is graded
  against next-day outcome, and thresholds are retuned weekly until ACT
  precision (share of ACT alerts still valid at grading) holds at or
  above 60% — a falsifiable target, not fixed vibes.
- **Quiet Sunday = "NO SIGNAL":** the same scan runs, and the report says
  NO SIGNAL explicitly, never filler picks; silence with a label is
  information, invented signals are not.
- **Violent day (SOL ±8%/1h):** rescans tighten to 15 minutes and
  thresholds rise 20% (volatility inflates every metric), while the
  max-5/day ACT cap stops a market-wide flush flooding the channel with
  correlated noise.
- **Failure behaviour:** 429s get backoff ×3; data older than 15 minutes
  is stale and flagged; if 2+ feeds are down the loop raises a loud
  DATA BLIND alert and sends no token alert on missing data — fail
  safe, not fail silent.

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
