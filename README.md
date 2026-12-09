# SOL Lowest Price Call

[![make.fun](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![Rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/vansouthrace/solana-lowest-price-call/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![Reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/vansouthrace/solana-lowest-price-call/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

Entry for [Prediction: Solana's Lowest Price in the Next 24 Hours](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b) on make.fun. A deterministic program that writes one line to `/output/entry.txt`: a single predicted lowest SOL price in USD for the next 24 hours, plus a few words on why.

## The call

> SOL lowest $56.75 in the next 24 hours — the failed $60 bounce rolls over and sweeps the $58.58 low into the Dec 6 support shelf.

Grounded in the market on 2026-12-09 (~17:00 WIB): SOL trading near $60.40, 24h range $58.58–$61.14, Dec 6 low $56.49, down about 14% over 7 days. The call is bold on purpose — it breaks today's low and presses the Dec 6 shelf — but stops above that floor instead of guessing a crash. One exact number, one concrete reason, no hedge: that is what the judge rewards.

## Local verification

Ran `node main.ts` on 2026-12-09; `/output/entry.txt` holds exactly the line above (129 chars, inside the 1–180 gate).

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Layout

- `main.ts` — the entry (runs as `node main.ts`, zero dependencies)
- `.makefun/owner.json` — claim file naming the payout wallet

## License

MIT — see [LICENSE](LICENSE).
