import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "00:00 UTC +q2h rescan",
  "1 Regime SOL+F&G (Pyth/Jupiter)",
  "2 Scan DexScreener+Helius: mint/freeze revoked, top10<25%, liq>=$50k rising, vol/liq .5-3",
  "3 Flow GMGN/Birdeye net>$10k/24h >=3 wallets; X min_faves:50 only if onchain confirms",
  "Score liq30 flow30 holders25 social15. ACT>=75 +2 families; WATCH 55-74",
  "ACT->TG+Slack: liq,top10%,flow; kill liq-20%/top10>25%/flip. WATCH->06:30 digest",
  "Dedup 1/token/6h unless tier up; max5/day",
  "Quiet Sun: NO SIGNAL. Violent SOL+-8%/1h: 15m rescan, thr+20%",
  "Grade D+1, wkly retune ACT precision>=60%. 429 backoffx3; stale>15m; 2+ down=DATA BLIND, no alert on missing",
].join("\n");

const chars = [...entry].length;
if (chars < 1 || chars > 600 || entry.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${chars} chars (need 1-600, non-whitespace)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
