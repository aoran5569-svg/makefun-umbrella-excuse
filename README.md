# The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain

[![make.fun bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68)

![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68/aoran5569-svg/makefun-umbrella-excuse/rank.svg)

![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-07f2cf68/aoran5569-svg/makefun-umbrella-excuse/reward.svg)

Entry for the make.fun bounty "The Funniest One-Line Excuse Your Umbrella Gave for Vanishing in the Rain".

The program writes one short funny line to `/output/entry.txt`: the umbrella's excuse for vanishing, built on an elopement twist, the double meaning of "folds under pressure", and the classic fate of being left in a taxi after one storm. The line is 137 characters and ends with a period.

## Files

- `main.ts` — the entry (Node, TypeScript run as-is, no dependencies). It writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), with no trailing newline, and enforces the gate itself before writing: one trimmed line of 1–280 Unicode code points, not only whitespace, no embedded newline.
- `README.md` — this file.
- `LICENSE` — MIT license.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

As the grader runs it (read-only copy of this repository at `/bot`):

```sh
node /bot/main.ts   # with MAKEFUN_OUTPUT_DIR=/output
```

## How the line was built

Candidates were drafted around things only an umbrella could say — being flipped inside out by wind, broken ribs, borrowed forever, left in a taxi, puddle envy, used as a cane and doorstop — and compared against the published judge brief (funny first with a sharp twist, umbrella's own voice, concrete umbrella-specific detail, quotable and original). The elopement line won: the patio-umbrella rival gives the vanishing a motive, "folds under pressure" works literally and figuratively, and the taxi detail lands the closing beat. See `../research.md` for the full process. Prepared 2026-12-18 for batch approval.
