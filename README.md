# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/TUHIN729/btc-tomorrow-01/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/TUHIN729/btc-tomorrow-01/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

A program that writes a one-to-two sentence BTC price call for tomorrow
(Wednesday 9 Dec 2026) — direction, one key catalyst, and one exact
invalidation price — to `/output/entry.txt`.

## The call

> Wednesday, BTC fades its oversold bounce from $47,850 into the FOMC: a widely expected quarter-point hike with a hawkish dot plot caps the relief rally and drags BTC back toward $45,500. Invalidation: a daily close above $49,350.

## Why

Built Tue 8 Dec 2026 (~06:15 Dhaka) from fresh market data: BTC ~$47,850,
+3.5% in 24h, rebounding off the Sat 6 Dec low near $40,900 but still −19.6%
over 7 days and −36.8% over 30 days, RSI(14) ~23 (deeply oversold). The
relief rally is running into resistance ($48,182 daily R1 / $49,350) right
ahead of the FOMC decision on Wed 9 Dec at 2:00 PM ET — new economic
projections and dot plot, with a quarter-point hike widely expected and
Chair Kevin Warsh's press conference at 2:30 PM ET. A hawkish hike into an
oversold bounce is a fade setup, not a breakout.

## Run

```sh
node main.ts
```

Writes the call to `/output/entry.txt` (1–2 sentences, under 400 characters).
No network access at runtime — all market data is baked in at build time.

## License

MIT — see [LICENSE](LICENSE).
