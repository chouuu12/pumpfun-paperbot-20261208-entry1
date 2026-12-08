// Pump.fun 6H Paper Bot Sprint — entry 1: early-momentum launch sniper.
// Run by the grader as `node /bot/main.ts`; the strategy lives in strategy.ts and
// the protocol in the vendored SDK shim (vendor/makefun-bot.ts, a copy of the kit's
// sdk/ts file).

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
