import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "00:00UTC+q2h. 1 Pyth px+Jupiter slip: riskon/off. 2 DexScreener+Helius mint/freeze,top10:liq>=$50k,vol/liq.5-3,top10<25%. 3 GMGN/Birdeye net>$10k/d,3+wallets; X50+faves if onchain confirms.",
  "z30d med/MAD: liq,flow,holders. ACT|z|>2.5>=2fam; WATCH1.5-2.5.",
  "Haiku explains alerts,cited; rules decide.",
  "ACT->TG+Slack liq,flow; kill liq-20%,top10>25%,flip=exit. WATCH->06:30 digest. P1 SOL+-8%/1h:page,15m,thr+20%.",
  "Dedup tok+sig6h unless z+50%,max5. QuietSun NO SIGNAL.",
  "Stale>15m/null drop;429x3 backoff->CoinGecko;2+down=DATA BLIND page;heartbeat15m;cap$2/day.",
  "D+1 grade;wkly retune ACT precision>=60%.",
].join("\n");

const chars = [...entry].length;
if (chars < 1 || chars > 600 || entry.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${chars} chars (need 1-600, non-whitespace)`);
}
const lines = entry.split("\n");
const required = ["z30d med/MAD", "Haiku explains", "DATA BLIND", "precision>=60%", "heartbeat15m"];
if (lines.length !== 7 || lines.some((l) => l.trim().length === 0) || required.some((t) => !entry.includes(t))) {
  throw new Error("entry.txt structure gate failed: need 7 non-empty lines with z-score, Haiku, DATA BLIND, precision, heartbeat");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
