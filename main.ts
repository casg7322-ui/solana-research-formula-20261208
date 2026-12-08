import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "1 UTC 00:05,06:00,q2h:Helius tx/holders;DexScreener liq;Birdeye/GMGN flow;Jupiter px;Pyth regime;X min_faves:50",
  "2 mint/freeze revoked;top10<25%;liq≥$50k↑;vol/liq.5-3;smart>$10k/24h≥3w;soc+onchain;≤5",
  "3 Claude liq30/flow30/hold25/soc15,$2/d cap:ACT≥75&≥2 indep fams agree,WATCH≥55;alert liq,top10%,flow;inval liq-20%/top10>25%/flow flip",
  "4 ACT→Telegram+Slack;WATCH→06:30 digest.Dedup token+rule/6h unless tier↑",
  "5 Grade D+1;wkly thr retune/precision;quiet:NO SIGNAL;violent SOL±8%/1h:15m,thr+20%,cap5",
  "6 429→backoff×3;miss:retry×2,flag,dropfam;stale>15m flag;≥2 dead→PagerDuty DATA BLIND;no missing alert",
].join("\n");

const chars = [...entry].length;
if (chars < 1 || chars > 600 || entry.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${chars} chars (need 1-600, non-whitespace)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
