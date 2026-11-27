# World News — Friday 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/NaufalDzz/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/NaufalDzz/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A single `1024×1024` illustrated editorial broadsheet summarizing the verified global news of **Friday, 27 November 2026 (UTC)** across all 9 world regions.

## Architecture

- **`main.ts`** — Zero-dependency Node 22+ TypeScript entrypoint that validates and deterministically copies `entry.png` to `/output/entry.png` (respecting `MAKEFUN_OUTPUT_DIR`).
- **`src/edition-data.mjs`** — Structured, source-attributed dataset of Friday 27 November 2026 stories, regional counts, certainty tags (`OFFICIAL`, `CONFIRMED`, `REPORTED`), `BY THE NUMBERS` metrics, UTC timeline milestones, map coordinates, and explicit `DATE CHECK` exclusions.
- **`src/poster-art.mjs`** — Original bespoke editorial poster SVG illustrations crafted for the 3 hero leads and 8 wide secondary stories.
- **`src/world-map.mjs`** — Clean vector world map with color-coded numbered story pins and programmatic spacing verification.
- **`src/broadsheet-html.mjs`** — Self-contained `1024×1024` editorial print layout engine designed for crisp 300px thumbnail legibility and full-resolution readability.
- **`src/render.mjs`** — Headless Chromium CDP renderer with automated DOM overflow, typography floor, map-pin spacing, numeric consistency, and excluded-date leak gates.

## Local Usage

Run the deterministic entry script:

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Re-render `entry.png` from source and run the full automated verification gate:

```bash
node src/render.mjs
```
