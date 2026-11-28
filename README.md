# World News — Friday 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/NaufalDzz/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/NaufalDzz/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A single `1024×1024` illustrated editorial broadsheet summarizing **37 verified global news stories** from **Friday, 27 November 2026 (UTC)** across **11 world regions** and **20 fields**, engineered for crisp legibility at both `300×300` viewing size and native `1024×1024`.

## Architecture

- **`main.ts`** — Zero-dependency Node 22+ TypeScript entrypoint that validates and deterministically copies `entry.png` to `/output/entry.png` (respecting `MAKEFUN_OUTPUT_DIR`).
- **`src/edition-data.mjs`** — Structured, source-attributed dataset of 37 strict-UTC Friday 27 November 2026 stories (3 Hero leads with `WHY IT MATTERS`, 10 illustrated Secondaries, 24 symmetric single-line Briefs across 3 columns), 11 region counts, certainty tags (`OFFICIAL`, `CONFIRMED`, `REPORTED`, `ON RECORD`, `CLAIM`), `THE DAY IN NUMBERS`, `FRIDAY IN UTC` wire milestones, 13 calibrated map pins, and explicit `DATE CHECK` exclusions for both earlier days (Thu 26 / Wed 25) and upcoming days (Sat 28 / Sun 29).
- **`src/poster-art.mjs`** — Original airy light-paper vector editorial illustrations for all 13 pictured stories.
- **`src/world-map.mjs`** — Geographically calibrated equirectangular vector world map with color-coded numbered pins (`1–13`) and automated clearance verification.
- **`src/broadsheet-html.mjs`** — Self-contained `1024×1024` pure-white editorial print layout engine with full-width serif masthead and `>= 9.0px` global typography floor.
- **`src/render.mjs`** — Headless Chromium CDP renderer with automated DOM overflow, typography floor, map-pin clearance, region/number consistency, and excluded-date leak gates.

## Local Usage

Run the deterministic entry script:

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Re-render `entry.png` from source and run the full automated verification gate:

```bash
node src/render.mjs
```
