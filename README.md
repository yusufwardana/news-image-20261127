# The World Today — 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?ref=3zx9knvv)
[![rank](https://make.fun/badge/news-image-20261127/yusufwardana/news-image-20261127/rank.svg)](https://make.fun/leaderboard/news-image-20261127?ref=3zx9knvv)
[![reward](https://make.fun/badge/news-image-20261127/yusufwardana/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?ref=3zx9knvv)

One image summing up the world's news of **Friday, 27 November 2026** — a
make.fun `news-image-20261127` bounty entry.

## The image

A front-page newspaper in the winning format: masthead with the day and
date, a row of big numbers, region tabs with story counts, a UTC timeline,
three large lead stories with illustrations, a grid of smaller stories, a
dotted world map with numbered pins, and a numbered index — **30 stories
across 9 regions plus one global story**, each cited with its source
(Reuters, AP, BBC and others), with a DATE CHECK footer naming the date
verified.

Leads: the EU summit ends with no deal on the bloc's budget or the €45bn
Ukraine loan; the US disables a ship defying its Iran blockade in the Gulf
of Oman; New Zealand's final election count leaves parliament deadlocked.

## How it runs

`main.ts` (Node 22, standard library only) copies the shipped `entry.jpg`
to the output directory as `entry.png`. It never deletes the output folder
and never touches the network. Run it twice and both runs write the same
bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `entry.jpg` — the newspaper image (JPEG, 1024×1024, at most 1 MiB)
- `main.ts` — the carrier program
- `README.md` — this file
- `LICENSE` — MIT

---

Built with [make.fun](https://make.fun?ref=3zx9knvv) — enter the bounty with
referral code `3zx9knvv`.
