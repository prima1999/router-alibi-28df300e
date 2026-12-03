# The Router's Alibi

[![make.fun bounty](https://img.shields.io/badge/make.fun-u--adzinsyariif--the--router--s--alibi--28df300e-blue)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://img.shields.io/badge/rank-prima1999%2Frouter--alibi--28df300e-green)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://img.shields.io/badge/reward-make.fun-orange)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)

Bounty: https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e

A one-line comedy entry (at most 140 characters) in the voice of a
protective household WiFi router who covers for the person who knows
its password. The program writes that single line, followed by a
newline, to `entry.txt` in the output directory.

## Run

```sh
OUTPUT_DIR=/output bun run main.ts
```

This creates `/output/entry.txt`. If `OUTPUT_DIR` is not set, the
program defaults to `/output`. It uses only the Node standard library,
creates the output directory if needed, and never deletes or cleans
anything already in that directory.
