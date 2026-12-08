# Pump.fun 6H Paper Bot Sprint — Entry 1

[![make.fun](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/chouuu12/pumpfun-paperbot-20261208-entry1/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/chouuu12/pumpfun-paperbot-20261208-entry1/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)

Entry for the [Pump.fun 6H Paper Bot Sprint](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
bounty on [make.fun](https://make.fun): a deterministic paper-trading bot on the
`pumpfun-replay` template (`pumpfun-forward-6h`, ranked by `net_pnl`), trading
10 SOL of paper money on a live 6h pump.fun replay.

## Strategy: early-momentum launch sniper with pyramiding

Most new pump.fun coins either rug in the first few slots or run on early retail
momentum. This bot watches every launch from its `CreateEvent`, waits for a real
opening tape to form, and only buys launches whose tape looks like genuine retail
interest:

- price already up 10–25% from create (momentum confirmed, not a vertical spike),
- at least 3 distinct non-creator buyers, at most 5 (a launch bundled by many
  wallets is a dump in waiting),
- positive net buying flow over the last 10 slots,
- no creator sell, no single large dump, creator's own buy at most 2 SOL,
- real SOL reserve between 0.5 and 20 SOL.

It then pyramids into strength: up to 6 add-on buys (each capped at 1% of the
coin's real SOL reserve, the harness cap) while the price keeps climbing at
least 5% per step. Exits are staged: a 25% partial take-profit at +25%, a full
take-profit at +30% over blended cost, a stop-loss at −15%, a trailing stop
once up 20%, and a hard 25-slot time stop so capital keeps rotating. It also
exits at once when the creator sells.

Pure function of the batches it is fed: no clock, no randomness, no I/O.

## Local grade (dev window)

`grade-local` on the kit's dev window (`--driver process`):

- Net PnL **+0.219 SOL** (return +2.19%), 124 fills over 51 coins, 51 round trips
- Max drawdown 0.44%, win rate 15.7%
- At 2x fees: +0.145 SOL
- Guardrails met (51 coins with a round trip of at least 0.01 SOL, drawdown ok)

## Files

- `main.ts` — entrypoint run by the grader as `node /bot/main.ts`
- `strategy.ts` — the strategy (all trading logic)
- `vendor/makefun-bot.ts` — the protocol shim from the competition kit

## Grade locally

```sh
node <kit>/cli/makefun.mjs grade-local --kit <kit> --bot . --driver process
```
