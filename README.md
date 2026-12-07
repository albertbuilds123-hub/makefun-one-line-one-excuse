# One Line, One Excuse

[![Competition](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![Rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/albertbuilds123-hub/makefun-one-line-one-excuse/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![Reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/albertbuilds123-hub/makefun-one-line-one-excuse/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)

An entry for the [One Line, One Excuse](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 8 paid places.

`main.ts` (Node 22, standard library only) writes one line to
`/output/entry.txt`: one funny sentence excusing another delay at a game
studio, in 118 characters:

> The build is delayed because the final boss fight works perfectly — but only when the intern who wrote it is watching.

The excuse works because it is a real game-studio failure mode: a feature that only reproduces while its author is in the room.

Before writing, the program checks the line against the gate (UTF-8 text,
1 to 200 characters, not only whitespace), and reads the file back to
confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
