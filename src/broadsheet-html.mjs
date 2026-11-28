// Self-contained HTML5 + CSS layout generator for the 1024x1024
// Friday 27 November 2026 World News Broadsheet (v3 Pass 2 — Zero Fine-Print, Zero Clip Edition).

import { renderWorldMapSvg } from './world-map.mjs';
import { renderPosterIllustration } from './poster-art.mjs';

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function certaintyClass(certainty) {
  if (certainty === 'OFFICIAL') return 'cert-official';
  if (certainty === 'CONFIRMED') return 'cert-confirmed';
  if (certainty === 'CLAIM' || certainty === 'OFFICIAL / CLAIM') return 'cert-claim';
  return 'cert-reported';
}

export function renderBroadsheetHtml(data) {
  const regionColorMap = Object.fromEntries(data.regions.map((r) => [r.id, r.color]));
  const totalStories = data.heroes.length + data.secondaries.length + data.briefs.length;
  const firstBriefId = data.briefs[0]?.id ?? 14;
  const lastBriefId = data.briefs[data.briefs.length - 1]?.id ?? totalStories;

  const timelineHtml = data.timeline
    .map(
      (t, idx) => `
      <span class="utc-item check-fit" data-audit="tl-${idx}">
        <strong class="utc-clock">${esc(t.utc)}</strong> ${esc(t.label)}
      </span>`
    )
    .join('<span class="utc-sep">·</span>');

  const numbersSidebarHtml = data.numbersRibbon
    .map(
      (m, idx) => `
      <div class="num-row">
        <span class="num-val check-fit" data-audit="ribbon-val-${idx}" style="color:${m.color}">${esc(m.value)}</span>
        <span class="num-lbl check-fit" data-audit="ribbon-lbl-${idx}">${esc(m.label)}</span>
      </div>`
    )
    .join('');

  const heroesHtml = data.heroes
    .map((story) => {
      const regColor = regionColorMap[story.region] ?? '#0e1c30';
      const artSvg = renderPosterIllustration(story.artKey, {
        id: story.id,
        cityTag: story.cityTag,
        bannerText: story.bannerText,
        accent: regColor,
      });
      return `
      <article class="hero-card" style="--accent:${regColor}">
        <div class="hero-art">${artSvg}</div>
        <div class="hero-body">
          <div class="card-meta">
            <span class="card-beat check-fit" data-audit="hero-beat-${story.id}">${esc(story.beat)}</span>
            <span class="cert-pill ${certaintyClass(story.certainty)}">${esc(story.certainty)}</span>
          </div>
          <h2 class="hero-headline check-fit" data-audit="hero-hl-${story.id}">${esc(story.headline)}</h2>
          <p class="hero-deck check-fit" data-audit="hero-deck-${story.id}">${esc(story.deck)}</p>
          <div class="card-foot">
            <span class="card-source check-fit" data-audit="hero-src-${story.id}">${esc(story.source)}</span>
            <span class="card-utc">${esc(story.utc)} UTC</span>
          </div>
        </div>
      </article>`;
    })
    .join('');

  const secondariesHtml = data.secondaries
    .map((story) => {
      const regColor = regionColorMap[story.region] ?? '#0e1c30';
      const artSvg = renderPosterIllustration(story.artKey, {
        id: story.id,
        cityTag: story.cityTag,
        bannerText: story.bannerText,
        accent: regColor,
      });
      return `
      <article class="sec-card" style="--accent:${regColor}">
        <div class="sec-art">${artSvg}</div>
        <div class="sec-body">
          <span class="card-beat card-beat-sm check-fit" data-audit="sec-beat-${story.id}">${esc(story.beat)}</span>
          <h3 class="sec-headline check-fit" data-audit="sec-hl-${story.id}">${esc(story.headline)}</h3>
          <div class="sec-foot">
            <span class="cert-pill cert-pill-sm ${certaintyClass(story.certainty)}">${esc(story.certainty)}</span>
            <span class="card-source check-fit" data-audit="sec-src-${story.id}">${esc(story.source)}</span>
          </div>
        </div>
      </article>`;
    })
    .join('');

  const regionPillsHtml = data.regions
    .map(
      (r) => `
      <div class="region-pill check-fit" data-audit="region-${esc(r.id)}" style="background:${r.color}">
        <span class="region-name">${esc(r.label)}</span>
        <span class="region-count">${r.count}</span>
      </div>`
    )
    .join('');

  const half = Math.ceil(data.briefs.length / 2);
  const leftBriefs = data.briefs.slice(0, half);
  const rightBriefs = data.briefs.slice(half);

  const renderBriefList = (items) =>
    items
      .map((b) => {
        const regColor = regionColorMap[b.region] ?? '#0e1c30';
        return `
        <li class="brief-item">
          <span class="brief-num" style="background:${regColor}">${b.id}</span>
          <div class="brief-content">
            <div class="brief-hl check-fit" data-audit="brief-hl-${b.id}">${esc(b.headline)}</div>
            <div class="brief-sub check-fit" data-audit="brief-sub-${b.id}">
              <strong style="color:${regColor}">${esc(b.location)}</strong> · ${esc(b.detail)} · <span class="brief-src">${esc(b.source)}</span>
            </div>
          </div>
        </li>`;
      })
      .join('');

  const mapSvg = renderWorldMapSvg(data.mapPins, regionColorMap);

  const excludedItemsHtml = data.dateCheck.excludedList
    .map((item, idx) => `<li class="dc-item check-fit" data-audit="dc-${idx}"><span class="dc-x">✗</span> ${esc(item)}</li>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>World News — Friday 27 November 2026</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #f6f2e8;
    color: #0e1c30;
    font-family: 'Noto Sans', 'DejaVu Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }

  .page {
    width: 1024px;
    height: 1024px;
    display: flex;
    flex-direction: column;
    background: #f6f2e8;
  }

  /* ===== FULL-BLEED DARK-NAVY TOP UTILITY BAR ===== */
  .top-bar {
    height: 23px;
    background: #0e1c30;
    padding: 0 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-shrink: 0;
  }
  .top-bar-left {
    color: #f8fafc;
    font-size: 10.5px;
    font-weight: 900;
    letter-spacing: 1.05px;
    text-transform: uppercase;
  }
  .top-bar-right {
    color: #fbbf24;
    font-size: 11.2px;
    font-weight: 900;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    font-variant-numeric: tabular-nums;
  }

  /* ===== INNER BODY ===== */
  .body-wrap {
    flex: 1;
    min-height: 0;
    padding: 1px 11px 7px 11px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  /* ===== AUTHORITATIVE UNCLIPPED MASTHEAD ===== */
  .masthead {
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex-shrink: 0;
  }
  .mast-title-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border-bottom: 1.5px solid #0e1c30;
    overflow: visible;
  }
  .masthead-date {
    font-family: 'Noto Serif', Georgia, serif;
    font-size: 62px;
    font-weight: 900;
    letter-spacing: -0.9px;
    line-height: 1.31;
    margin: 0;
    white-space: nowrap;
    color: #0e1c30;
  }
  .mast-deck {
    text-align: center;
    font-family: 'Noto Serif', Georgia, serif;
    font-style: italic;
    font-size: 11.9px;
    font-weight: 700;
    color: #991b1b;
    line-height: 1.22;
    white-space: nowrap;
    overflow: hidden;
  }

  /* ===== DARK-NAVY HORIZONTAL UTC WIRE BAR ===== */
  .utc-bar {
    height: 22px;
    background: #0e1c30;
    border-radius: 2.5px;
    display: flex;
    align-items: center;
    padding: 0 7px;
    gap: 7px;
    flex-shrink: 0;
  }
  .utc-badge {
    background: #b91c1c;
    color: #ffffff;
    font-size: 9.2px;
    font-weight: 900;
    letter-spacing: 0.55px;
    padding: 1px 6px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .utc-items {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10.2px;
    font-weight: 700;
    color: #f8fafc;
    white-space: nowrap;
    overflow: hidden;
    min-width: 0;
  }
  .utc-clock {
    font-family: 'Noto Sans Mono', 'DejaVu Sans Mono', monospace;
    font-size: 9.6px;
    font-weight: 900;
    color: #fbbf24;
  }
  .utc-sep {
    color: #64748b;
    font-weight: 900;
  }

  /* ===== TIER 1: 3 HERO LEADS + DARK-NAVY DAY IN NUMBERS SIDEBAR ===== */
  .tier1-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) 210px;
    gap: 7px;
    height: 250px;
    flex-shrink: 0;
  }
  .hero-card {
    background: #ffffff;
    border: 1px solid #c9bfa9;
    border-top: 3px solid var(--accent);
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 1px 2px rgba(14, 28, 48, 0.08);
  }
  .hero-art {
    width: 100%;
    height: 114px;
    overflow: hidden;
    flex-shrink: 0;
  }
  .hero-art svg, .sec-art svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .hero-body {
    flex: 1;
    padding: 5px 8px 5px 8px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
  }
  .card-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    min-width: 0;
  }
  .card-beat {
    font-size: 9.3px;
    font-weight: 900;
    letter-spacing: 0.35px;
    text-transform: uppercase;
    color: var(--accent);
    white-space: nowrap;
    overflow: hidden;
    min-width: 0;
  }
  .card-beat-sm {
    font-size: 9.0px;
    letter-spacing: 0.25px;
  }
  .cert-pill {
    font-size: 9.0px;
    font-weight: 900;
    letter-spacing: 0.15px;
    padding: 0.5px 4px;
    border-radius: 2px;
    border: 1px solid;
    flex-shrink: 0;
    line-height: 1.08;
  }
  .cert-pill-sm {
    font-size: 9.0px;
    padding: 0px 3.5px;
  }
  .cert-official { color: #164878; background: #e8f3fd; border-color: #93bce0; }
  .cert-confirmed { color: #166534; background: #e6faee; border-color: #7ee2a8; }
  .cert-reported { color: #854d0e; background: #fef9c3; border-color: #eab308; }
  .cert-claim { color: #991b1b; background: #fee2e2; border-color: #f87171; }

  .hero-headline {
    font-family: 'Noto Sans Display', 'Noto Sans', sans-serif;
    font-size: 19.8px;
    font-weight: 900;
    line-height: 1.13;
    color: #0b1220;
    letter-spacing: -0.38px;
    overflow: hidden;
  }
  .hero-deck {
    font-size: 11.1px;
    line-height: 1.22;
    color: #1e293b;
    font-weight: 500;
    overflow: hidden;
  }
  .card-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #e7dfd0;
    padding-top: 2.5px;
    font-size: 9.2px;
    color: #334155;
    font-weight: 700;
    gap: 4px;
  }
  .card-source {
    white-space: nowrap;
    overflow: hidden;
    flex: 1;
    min-width: 0;
  }
  .card-utc {
    color: #0e1c30;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;
  }

  /* ===== DARK-NAVY THE DAY IN NUMBERS SIDEBAR (FULL-HEIGHT, ZERO DEAD SLAB) ===== */
  .numbers-sidebar {
    background: #0e1c30;
    border-radius: 3px;
    padding: 7px 10px 6px 10px;
    display: flex;
    flex-direction: column;
    color: #ffffff;
    box-shadow: 0 1px 3px rgba(14, 28, 48, 0.16);
  }
  .numbers-title {
    font-size: 10.2px;
    font-weight: 900;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    color: #fbbf24;
    border-bottom: 1.5px solid #2b4568;
    padding-bottom: 4px;
    flex-shrink: 0;
  }
  .numbers-list {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .num-row {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    border-bottom: 1px solid #1f3654;
    min-width: 0;
  }
  .num-row:last-child {
    border-bottom: none;
  }
  .num-val {
    font-family: 'Noto Sans Display', 'Noto Sans', sans-serif;
    font-size: 25.0px;
    font-weight: 900;
    line-height: 1.18;
    letter-spacing: -0.4px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
  }
  .num-lbl {
    font-size: 10.3px;
    font-weight: 600;
    line-height: 1.15;
    color: #e2e8f0;
    white-space: nowrap;
    overflow: hidden;
  }

  /* ===== TIER 2: 10 DECK-FREE ILLUSTRATED SECONDARIES (2x5) ===== */
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    grid-template-rows: repeat(2, 139px);
    gap: 6px;
    flex-shrink: 0;
  }
  .sec-card {
    background: #ffffff;
    border: 1px solid #c9bfa9;
    border-top: 2.5px solid var(--accent);
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 1px 1.5px rgba(14, 28, 48, 0.06);
  }
  .sec-art {
    width: 100%;
    height: 63px;
    overflow: hidden;
    flex-shrink: 0;
  }
  .sec-body {
    flex: 1;
    padding: 3.5px 7px 4.5px 7px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
  }
  .sec-headline {
    font-family: 'Noto Sans Display', 'Noto Sans', sans-serif;
    font-size: 14.4px;
    font-weight: 900;
    line-height: 1.24;
    color: #0b1220;
    letter-spacing: -0.28px;
    overflow: hidden;
  }
  .sec-foot {
    display: flex;
    align-items: center;
    gap: 4px;
    border-top: 1px solid #ebe4d6;
    padding-top: 2.5px;
    font-size: 9.2px;
    color: #334155;
    font-weight: 700;
    min-width: 0;
  }

  /* ===== TIER 3: 16 ULTRA-SPACIOUS BRIEFS (8+8) + MAP & DATE CHECK ===== */
  .lower-wrap {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .lower-header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 2px solid #0e1c30;
    padding-top: 3px;
    gap: 8px;
    flex-shrink: 0;
  }
  .lower-title {
    font-size: 10.4px;
    font-weight: 900;
    letter-spacing: 0.45px;
    text-transform: uppercase;
    color: #0e1c30;
  }
  .how-sure-bar {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 9.0px;
    font-weight: 800;
    color: #334155;
  }
  .region-bar {
    display: grid;
    grid-template-columns: repeat(9, minmax(0, 1fr));
    gap: 4px;
    height: 19px;
    flex-shrink: 0;
  }
  .region-pill {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    border-radius: 2px;
    color: #ffffff;
    font-size: 9.0px;
    font-weight: 900;
    letter-spacing: 0.15px;
    text-transform: uppercase;
    white-space: nowrap;
    overflow: hidden;
    padding: 0 3px;
  }
  .region-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.25);
    border-radius: 2px;
    padding: 0 3.5px;
    height: 12.5px;
    font-size: 9.0px;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
  }

  .lower-split {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) 296px;
    gap: 10px;
  }

  /* 2 Ultra-Spacious Brief Columns (8 items each -> ~35px per row!) */
  .brief-cols {
    min-height: 0;
    min-width: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 11px;
  }
  .brief-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
    min-width: 0;
  }
  .brief-item {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    border-bottom: 1px solid #dfd6c5;
    padding: 1.5px 0 3px 0;
    min-width: 0;
  }
  .brief-item:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  .brief-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 21px;
    height: 18px;
    margin-top: 1px;
    border-radius: 2.5px;
    color: #ffffff;
    font-size: 9.8px;
    font-weight: 900;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .brief-content {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1.5px;
  }
  .brief-hl {
    font-size: 12.1px;
    font-weight: 900;
    line-height: 1.18;
    color: #0b1220;
    white-space: nowrap;
    overflow: hidden;
  }
  .brief-sub {
    font-size: 10.1px;
    font-weight: 600;
    line-height: 1.18;
    color: #334155;
    white-space: nowrap;
    overflow: hidden;
  }
  .brief-src {
    color: #1e293b;
    font-weight: 700;
  }

  /* Right Stacked Column: High-Contrast World Map + Prominent DATE CHECK Box */
  .lower-right {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 6px;
    min-height: 0;
  }
  .map-block {
    display: flex;
    flex-direction: column;
    gap: 2.5px;
  }
  .map-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .map-title {
    font-size: 9.6px;
    font-weight: 900;
    letter-spacing: 0.45px;
    text-transform: uppercase;
    color: #0e1c30;
  }
  .map-sub {
    font-size: 9.0px;
    font-weight: 800;
    color: #334155;
    text-transform: uppercase;
  }
  .world-map-svg {
    display: block;
    width: 296px;
    height: 146px;
  }

  .date-check-box {
    flex: 1;
    background: #fdf6f5;
    border: 1.5px solid #b91c1c;
    border-radius: 3px;
    padding: 5px 6px 4.5px 6px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
  }
  .dc-top {
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .dc-badge {
    background: #b91c1c;
    color: #ffffff;
    font-size: 9.1px;
    font-weight: 900;
    letter-spacing: 0.4px;
    padding: 1px 5px;
    border-radius: 2px;
    text-transform: uppercase;
    flex-shrink: 0;
  }
  .dc-claim {
    font-size: 9.6px;
    font-weight: 900;
    color: #0e1c30;
    line-height: 1.15;
    white-space: nowrap;
    overflow: hidden;
  }
  .dc-sub {
    font-size: 9.1px;
    font-weight: 900;
    color: #991b1b;
    letter-spacing: 0.2px;
    text-transform: uppercase;
  }
  .dc-grid {
    list-style: none;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 2.5px 5px;
  }
  .dc-item {
    font-size: 9.2px;
    font-weight: 600;
    color: #1e293b;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
  }
  .dc-x {
    color: #b91c1c;
    font-weight: 900;
  }
  .dc-foot {
    font-size: 9.0px;
    font-weight: 600;
    color: #334155;
    border-top: 1px solid #eccbcb;
    padding-top: 2px;
    white-space: nowrap;
    overflow: hidden;
  }
</style>
</head>
<body>
  <main class="page">
    <div class="top-bar">
      <span class="top-bar-left">${esc(data.meta.kickerLeft)}</span>
      <span class="top-bar-right check-fit" data-audit="top-count">${totalStories} STORIES · ${data.regions.length} REGIONS · ${esc(data.meta.editionTag)}</span>
    </div>

    <div class="body-wrap">
      <header class="masthead">
        <div class="mast-title-wrap check-fit" data-audit="mast-title-wrap">
          <h1 class="masthead-date check-fit" data-audit="masthead-date">Friday 27 November 2026</h1>
        </div>
        <p class="mast-deck check-fit" data-audit="masthead-deck">${esc(data.meta.deck)}</p>
      </header>

      <section class="utc-bar" aria-label="Day in UTC">
        <span class="utc-badge">UTC</span>
        <div class="utc-items">${timelineHtml}</div>
      </section>

      <section class="tier1-grid" aria-label="Lead Stories and Day in Numbers">
        ${heroesHtml}
        <aside class="numbers-sidebar" aria-label="The Day in Numbers">
          <div class="numbers-title">The Day in Numbers</div>
          <div class="numbers-list">${numbersSidebarHtml}</div>
        </aside>
      </section>

      <section class="sec-grid" aria-label="Major Illustrated Stories">
        ${secondariesHtml}
      </section>

      <section class="lower-wrap" aria-label="More Stories, World Map and Date Check">
        <div class="lower-header-row">
          <span class="lower-title">Also on Friday 27 November — Stories ${firstBriefId}–${lastBriefId} (${data.briefs.length} Briefs)</span>
          <div class="how-sure-bar">
            <span>HOW SURE:</span>
            <span class="cert-pill cert-pill-sm cert-official">OFFICIAL</span>
            <span class="cert-pill cert-pill-sm cert-confirmed">CONFIRMED</span>
            <span class="cert-pill cert-pill-sm cert-reported">REPORTED</span>
            <span class="cert-pill cert-pill-sm cert-claim">CLAIM</span>
          </div>
        </div>

        <div class="region-bar">${regionPillsHtml}</div>

        <div class="lower-split">
          <div class="brief-cols">
            <ul class="brief-list">${renderBriefList(leftBriefs)}</ul>
            <ul class="brief-list">${renderBriefList(rightBriefs)}</ul>
          </div>

          <div class="lower-right">
            <div class="map-block">
              <div class="map-head">
                <span class="map-title">Where It Happened</span>
                <span class="map-sub">Pins = Stories 1–13</span>
              </div>
              ${mapSvg}
            </div>

            <div class="date-check-box">
              <div class="dc-top">
                <span class="dc-badge">Date Check</span>
                <span class="dc-claim check-fit" data-audit="dc-claim">All ${totalStories} stories broke Fri 27 Nov (UTC)</span>
              </div>
              <div class="dc-sub">Not on this page (earlier days):</div>
              <ul class="dc-grid">${excludedItemsHtml}</ul>
              <div class="dc-foot check-fit" data-audit="dc-foot">Drawn illustrations, not photos · All items sourced</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</body>
</html>`;
}
