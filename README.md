# Four Words, One Room: The Line You Said Out Loud

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/c/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/Nacre04/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/rank.svg)](https://make.fun/c/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/Nacre04/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/reward.svg)](https://make.fun/c/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

A small Node 22 (stdlib only) program that writes one line — a sentence said out
loud in a room and immediately regretted — to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

Entry for the [Four Words, One Room: The Line You Said Out Loud](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50) bounty on make.fun.

## The entry

> The client was still on speaker when I leaned back and said it. "Honestly? We could've just emailed this."

106 characters, one line, no trailing newline.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## How it works

`main.ts` holds the entry as a constant, checks the gate itself (1–140
characters, single line, not only whitespace, valid UTF-8), writes it exactly —
no trailing newline — then reads the file back and verifies it byte-for-byte
before exiting.
