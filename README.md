# One Sentence, One Unpopular Truth

[![Competition](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/competitions/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![Rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/hotlinebro/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e-d4f4e2/rank.svg)](https://make.fun/competitions/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![Reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/hotlinebro/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e-d4f4e2/reward.svg)](https://make.fun/competitions/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

Entry for the make.fun competition **One Sentence, One Unpopular Truth**
(`u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e`): one brutally honest,
slightly unpopular truth about everyday life, work or the internet, in a
single sentence.

## The line

> Most meetings exist because nobody wants to write the decision down and own it.

The line names the thing everyone half-knows about work but rarely says out
loud: meetings multiply where nobody will put a decision in writing and take
responsibility for it.

## How it runs

`main.ts` (Node 22+, stdlib only, no network) writes the line to
`/output/entry.txt` and self-checks the gate first: 1–200 characters, exactly
one sentence, no banned template words.

```sh
node main.ts
cat /output/entry.txt
```
