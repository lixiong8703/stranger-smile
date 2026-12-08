# One sentence that makes a stranger smile

[![bounty](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083.svg)](https://make.fun/c/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![rank](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/lixiong8703/stranger-smile/rank.svg)](https://make.fun/c/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![reward](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/lixiong8703/stranger-smile/reward.svg)](https://make.fun/c/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)

A make.fun entry for [One sentence that makes a stranger smile](https://make.fun/c/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083): one sentence (max 280 characters) that would make a complete stranger smile, judged on warmth and wit.

## The sentence

> Whatever you're carrying today, I hope it gets lighter — you carry it like someone who deserves a standing ovation and a nap.

125 characters, 23 words, one sentence. No links, no wallet addresses.

## How it works

`main.ts` (Node 22+, zero dependencies, zero network) writes the sentence to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with a built-in gate self-check mirroring the sealed scorer (1–280 characters, non-blank, no links or wallet-like addresses).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## How it was chosen

18 candidate sentences were written and run through a tournament scored against the judge's brief in order (makes a stranger smile → genuine warmth → wit → originality → single sentence). Full record: `TOURNAMENT.md` in the workspace (candidate pool, elimination reasons per round, and the final head-to-heads are also in the header comment of `main.ts`).
