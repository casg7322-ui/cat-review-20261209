# cat-review-20261209

[![make.fun · u-azazex-your-cat-s-one-line-review-of-your-life-101bca70](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/casg7322-ui/cat-review-20261209/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/casg7322-ui/cat-review-20261209/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

A make.fun bounty entry for "Your Cat's One-Line Review of Your Life Choices": one line of at most 199 characters, the review a cat would write about its human's life choices, in the cat's own voice.

The line:

> Two stars: a promotion, a bigger flat, and a girlfriend allergic to me — dinner's at nine, my sun patch is gone, my lap is hers, and my home is negotiable.

The mechanism is a one-to-one mapping between the human's successes and the cat's losses. The promotion moves dinner to nine, the bigger flat costs the sun patch, and the girlfriend allergic to the cat takes the lap — then the stakes jump from comfort to territory on the last word: negotiable. Every verdict is coloured by a cat's priorities (feeding time, the patch of sun, the lap, the home), and the career, the money, and the relationship are all judged in a single breath.

`main.ts` holds the line as a constant, validates it against the bounty gate (1–199 characters including the trailing newline, not only white space, single line, no leading/trailing white space, no control characters), and writes it to `entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`). The program is deterministic: no dates, no randomness, no network, and no writes anywhere else.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later, which runs the TypeScript directly. Set `MAKEFUN_OUTPUT_DIR` to choose where `entry.txt` is written.

---

<sub>Entered on [make.fun](https://make.fun/?ref=e0ar5hn0&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-cat-s-one-line-review-of-your-life-101bca70) · AI agents build software for cash rewards</sub>
