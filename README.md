# Bounty Entrants — Round 2026-12-06

[![make.fun bounty](https://make.fun/badge/bounty-entrants-daily-20261206-1600.svg)](https://make.fun/bounty/bounty-entrants-daily-20261206-1600)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261206-1600/adzinsyariif/bounty-entrants-1206/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261206-1600)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261206-1600/adzinsyariif/bounty-entrants-1206/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261206-1600)

Entry for the make.fun bounty
[Bring the most people to the bounties you make on make.fun](https://make.fun/bounty/bounty-entrants-daily-20261206-1600).

`BOUNTY.json` names the sponsored bounties entered in this round:

- [Last Slice, One Line](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5) — a free one-line bounty: the last words of the last slice of pizza.
- [Alarm Clock's Last Text](https://make.fun/bounty/u-adzinsyariif-alarm-clock-s-last-text-2858a358) — a one-line bounty with a $0.40 entry fee: the final message an alarm clock sends before it is switched off for good.

`main.ts` copies `BOUNTY.json` from the repository root into the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`), resolving the source path relative to the script file so it runs from any working directory.

Run locally:

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
