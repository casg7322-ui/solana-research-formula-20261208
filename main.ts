import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "1 UTC 00:05,06:00,+2h recheck: Helius tx/holders; DexScreener pairs/liq; Birdeye/GMGN flow; Jupiter price; Pyth regime; X min_faves:50 sent.",
  "2 Screen mint/freeze revoked; top10<25%; liq≥$50k↑; vol/liq.5-3; smart>$10k/24h,≥3 wallets; social needs onchain. ≤5.",
  "3 Claude score+summary(cap$2/d): ACT≥75,WATCH≥55; alert:liq,top10%,flow,invalidation.",
  "4 ACT→Telegram+Slack; WATCH→06:30 digest. Dedup token+rule/6h unless tier↑.",
  "5 Log+grade D+1; quiet:NO SIGNAL; violent SOL±8%/1h recheck15m,thr+20%,cap5.",
  "6 429→exp backoff×3; stale>15m flag; ≥2 dead→PagerDuty DATA BLIND; no missing-data alerts; cache+cap.",
].join("\n");

const chars = [...entry].length;
if (chars < 1 || chars > 600 || entry.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${chars} chars (need 1-600, non-whitespace)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
