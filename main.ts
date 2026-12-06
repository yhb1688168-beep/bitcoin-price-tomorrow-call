// Bitcoin Price Tomorrow: One Number, One Reason — a make.fun entry.
// One exact price, one reason. Priced 6 Dec 2026, when BTC traded
// near $44,500 on Binance after crashing to a $40,833 low on
// Saturday and bouncing 8% off it, with forced selling flushed.
// A tiny program that writes the call to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "$45,200 — Bitcoin bounced 8% off Saturday's $40,833 washout low with RSI at 15 and forced sellers flushed, so the dead-cat bounce has room to reclaim $45,000 before sellers reload.";
const MAX_CHARS = 280;

const text = LINE.trim();
if (text.length < 1 || text.length > MAX_CHARS || text.includes("\n")) {
  throw new Error(`entry must be one line of 1-${MAX_CHARS} characters, got ${text.length}`);
}

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} characters)`);
