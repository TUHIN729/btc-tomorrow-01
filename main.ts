// BTC Tomorrow: Sharpest Price Call Wins
// Entry program for make.fun competition
// u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94
//
// Market snapshot baked in at build time (Tue 8 Dec 2026, ~06:15 Dhaka / 00:15 UTC):
//   BTC ~$47,850, +3.5% over 24h (range $45,850-$48,750), rebounding off the
//   Sat 6 Dec low near $40,900; still -19.6% over 7 days and -36.8% over 30 days.
//   RSI(14) ~23 (deeply oversold), Fear & Greed 6 (Extreme Fear).
//   Nearest resistance $48,182 (daily R1) / $49,350; nearest support $45,561 pivot.
//   Catalyst: FOMC decision Wed 9 Dec 2:00 PM ET with new economic projections
//   and dot plot; a quarter-point HIKE is widely expected (CNBC), with Chair
//   Kevin Warsh's press conference at 2:30 PM ET. A hike into an oversold
//   relief rally is a fade setup: the bounce is capped at resistance and the
//   hawkish dot plot drags BTC back toward the $45,561 pivot.
//   No network access at runtime: all data above is baked in here.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const CALL =
  "Wednesday, BTC fades its oversold bounce from $47,850 into the FOMC: a widely expected quarter-point hike with a hawkish dot plot caps the relief rally and drags BTC back toward $45,500. Invalidation: a daily close above $49,350.";

// Sealed-scorer gate: /output/entry.txt must be 1-400 chars, 1-2 sentences.
const sentences = CALL.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
if (CALL.length < 1 || CALL.length > 400) {
  throw new Error(`Call is ${CALL.length} chars, outside the 1-400 gate`);
}
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`Call has ${sentences.length} sentences, outside the 1-2 gate`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Clear stale contents of /output without ever removing the directory itself
// (the grader mounts it root-owned).
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, CALL, "utf8");
console.log(`Wrote ${CALL.length} chars to ${outDir}/entry.txt`);
