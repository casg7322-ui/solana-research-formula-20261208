# The Daily Solana Research Formula

[![make.fun bounty](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/casg7322-ui/solana-research-formula-20261208/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/casg7322-ui/solana-research-formula-20261208/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard)

Bounty: https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f

A 596-character daily Solana research workflow: ordered regime, safety
and flow checks at 00:00 UTC, z-scored signals against 30-day baselines,
a bounded Haiku explainer that never decides, ACT/WATCH alerts with
dedup, next-day grading against a precision target, and fail-loud
behaviour (fallback source, heartbeat, DATA BLIND page) when data
goes missing.

## The formula

> 00:00UTC+q2h. 1 Pyth px+Jupiter slip: riskon/off. 2 DexScreener+Helius mint/freeze,top10:liq>=$50k,vol/liq.5-3,top10<25%. 3 GMGN/Birdeye net>$10k/d,3+wallets; X50+faves if onchain confirms.
> z30d med/MAD: liq,flow,holders. ACT|z|>2.5>=2fam; WATCH1.5-2.5.
> Haiku explains alerts,cited; rules decide.
> ACT->TG+Slack liq,flow; kill liq-20%,top10>25%,flip=exit. WATCH->06:30 digest. P1 SOL+-8%/1h:page,15m,thr+20%.
> Dedup tok+sig6h unless z+50%,max5. QuietSun NO SIGNAL.
> Stale>15m/null drop;429x3 backoff->CoinGecko;2+down=DATA BLIND page;heartbeat15m;cap$2/day.
> D+1 grade;wkly retune ACT precision>=60%.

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
- **Z-scores vs 30-day median/MAD:** liquidity, flow and holder signals
  are scored as robust z-scores against their own 30-day median and
  median absolute deviation, not fixed weights. A token is compared to
  its own recent behaviour, so a thin token and a deep token are judged
  on how unusual today is for each of them — and MAD keeps one wash
  spike from moving the baseline the way a mean/standard-deviation
  score would.
- **ACT |z|>2.5 in ≥2 families / WATCH 1.5–2.5:** a single hot metric
  never triggers ACT — at least two independent signal families
  (liquidity, flow, holders) must each break |z|>2.5, so one manipulated
  feed cannot manufacture conviction. The WATCH band is closed at 2.5
  so the tiers never overlap: 1.5–2.5 is watched, above 2.5 with
  confluence is acted on.
- **Haiku explains, rules decide:** Claude Haiku writes the alert brief
  from the fired rows only, with citations to the underlying data; it
  cannot create, suppress or upgrade a signal. The deterministic rules
  above decide ACT/WATCH, so the model's job is legibility, not
  judgement — and a missing or wrong explanation never changes an
  alert that the numbers already justified.
- **Alert payload + concrete invalidation:** every alert carries liquidity,
  top10%, and flow, plus a falsifiable invalidation — liquidity down 20%,
  top-10 concentration above 25%, or smart flow flipping. The reader sees
  exit capacity, concentration risk, the triggering flow, and exactly what
  proves the call wrong.
- **Routing + dedup:** ACT goes to Telegram+Slack immediately, WATCH waits
  for the 06:30 digest. One alert per token+signal per 6h unless the
  z-score rises a further 50%, and at most 5 ACT alerts per day, so a
  persistent signal cannot spam and a genuine escalation is never
  suppressed.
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
- **Failure behaviour:** data older than 15 minutes is stale and dropped,
  and null fields are dropped rather than read as zero (a missing value
  must never look like a real 0% signal). 429s get backoff ×3, then the
  price feed falls back to CoinGecko; a 15-minute heartbeat pages if a
  scheduled run is missed, so a dead loop is loud instead of silent;
  if 2+ feeds are down the loop pages DATA BLIND and sends no token
  alert on missing data. Total data/model spend is capped at $2/day,
  so a runaway rescan loop cannot burn budget unnoticed.

## Run it

Requires Node.js 22.18+ (or 24+).

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` is deterministic (no network, clock, or randomness), validates
the 1–600 character gate plus the 7-line structure (z-score, Haiku,
DATA BLIND, precision and heartbeat tokens present) before writing, and
writes only `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

---

Built for make.fun. Join via my referral: https://make.fun/r/e0ar5hn0
