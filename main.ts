// Bitcoin Price Tomorrow: One Number, One Reason.
// This program writes one exact BTC price plus one sentence of reasoning to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The call: $43,500 for the Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07.
// Context as of 2026-12-06 ~00:20 UTC: BTC ~$43,000 after a -27% week, Dec 4 close
// $45,500, Dec 5 close $45,028, intraday low $42,000. The $42,000 low held twice,
// so the close bounces modestly on short-covering without reclaiming $44,000.
const LINE =
  "$43,500. Bitcoin bounced off the $42,000 December 4 low after the $45,500 breakdown, and short-covering into the close lifts it back toward $44,000 without reclaiming it.";

// The gate requires 1 to 280 characters of UTF-8 text, not only whitespace.
const MAX_CHARS = 280;
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
