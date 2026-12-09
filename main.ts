import { mkdirSync, writeFileSync } from "node:fs";

// Predicted lowest SOL price in USD over the next 24 hours, plus the reason.
// Grounded 2026-12-09 ~17:00 WIB: SOL ~$60.40, 24h range $58.58-$61.14,
// Dec 6 low $56.49, down ~14% in 7 days. The call is deliberately bold:
// it breaks today's low and presses the Dec 6 shelf, but stops above it.
const entry =
  "SOL lowest $56.75 in the next 24 hours — the failed $60 bounce rolls over and sweeps the $58.58 low into the Dec 6 support shelf.";

// The gate allows 1-180 characters; refuse to emit an over-long line.
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
