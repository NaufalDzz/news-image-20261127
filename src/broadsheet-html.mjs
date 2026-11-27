// Self-contained HTML5 + CSS layout generator for the 1024x1024
// Friday 27 November 2026 World News Broadsheet.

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
  const firstBriefId = data.briefs[0]?.id ?? 12;
  const lastBriefId = data.briefs[data.briefs.length - 1]?.id ?? totalStories;

  const regionPillsHtml = data.regions
    .map(
      (r) => `
      <div class="region-pill check-fit" data-audit="region-${esc(r.id)}" style="background:${r.color}">
        <span class="region-name">${esc(r.label)}</span>
        <span class="region-count">${r.count}</span>
      </div>`
    )
    .join('');

  const heroesHtml = data.heroes
    .map((story) => {
      const regColor = regionColorMap[story.region] ?? '#1a365d';
      const artSvg = renderPosterIllustration(story.artKey, {
        width: 326,
        height: 92,
        statPrimary: story.statPrimary,
        statSecondary: story.statSecondary,
        accent: regColor,
      });
      return `
      <article class="hero-card" style="--accent:${regColor}">
        <div class="hero-art">${artSvg}</div>
        <div class="card-body hero-body">
          <div class="card-meta">
            <span class="story-num" style="background:${regColor}">${story.id}</span>
            <span class="story-loc check-fit" data-audit="hero-loc-${story.id}">${esc(story.location)}</span>
            <span class="cert-pill ${certaintyClass(story.certainty)}">${esc(story.certainty)}</span>
          </div>
          <h2 class="hero-headline check-fit" data-audit="hero-hl-${story.id}">${esc(story.headline)}</h2>
          <p class="hero-deck check-fit" data-audit="hero-deck-${story.id}">${esc(story.deck)}</p>
          <div class="card-foot">
            <span class="card-source check-fit" data-audit="hero-src-${story.id}">Source: ${esc(story.source)}</span>
            <span class="card-utc">${esc(story.utc)} UTC</span>
          </div>
        </div>
      </article>`;
    })
    .join('');

  const secondariesHtml = data.secondaries
    .map((story) => {
      const regColor = regionColorMap[story.region] ?? '#1a365d';
      const artSvg = renderPosterIllustration(story.artKey, {
        width: 243,
        height: 54,
        statPrimary: story.statPrimary,
        statSecondary: story.statSecondary,
        accent: regColor,
      });
      return `
      <article class="sec-card" style="--accent:${regColor}">
        <div class="sec-art">${artSvg}</div>
        <div class="card-body sec-body">
          <div class="card-meta">
            <span class="story-num story-num-sm" style="background:${regColor}">${story.id}</span>
            <span class="story-loc story-loc-sm check-fit" data-audit="sec-loc-${story.id}">${esc(story.location)}</span>
            <span class="cert-pill cert-pill-sm ${certaintyClass(story.certainty)}">${esc(story.certainty)}</span>
          </div>
          <h3 class="sec-headline check-fit" data-audit="sec-hl-${story.id}">${esc(story.headline)}</h3>
          <p class="sec-deck check-fit" data-audit="sec-deck-${story.id}">${esc(story.deck)}</p>
          <div class="card-foot card-foot-sm">
            <span class="card-source check-fit" data-audit="sec-src-${story.id}">${esc(story.source)}</span>
          </div>
        </div>
      </article>`;
    })
    .join('');

  const ribbonMetricsHtml = data.numbersRibbon
    .map(
      (m, idx) => `
      <div class="ribbon-item">
        <span class="ribbon-val check-fit" data-audit="ribbon-val-${idx}" style="color:${m.color}">${esc(m.value)}</span>
        <span class="ribbon-lbl check-fit" data-audit="ribbon-lbl-${idx}">${esc(m.label)}</span>
      </div>`
    )
    .join('');

  const timelineHtml = data.timeline
    .map(
      (t, idx) => `
      <li class="tl-row">
        <span class="tl-time">${esc(t.utc)}</span>
        <span class="tl-dot" style="background:${regionColorMap[t.region] ?? '#1a365d'}"></span>
        <span class="tl-text check-fit" data-audit="tl-${idx}">${esc(t.label)}</span>
      </li>`
    )
    .join('');

  const half = Math.ceil(data.briefs.length / 2);
  const leftBriefs = data.briefs.slice(0, half);
  const rightBriefs = data.briefs.slice(half);

  const renderBriefList = (items) =>
    items
      .map((b) => {
        const regColor = regionColorMap[b.region] ?? '#1a365d';
        return `
        <li class="brief-item">
          <span class="brief-num" style="background:${regColor}">${b.id}</span>
          <span class="brief-text check-fit" data-audit="brief-${b.id}"><strong>${esc(b.location)}:</strong> ${esc(b.text)} <span class="brief-src">(${esc(b.source)})</span></span>
        </li>`;
      })
      .join('');

  const mapSvg = renderWorldMapSvg(data.mapPins, regionColorMap);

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
    background: #f7f3ea;
    color: #11161f;
    font-family: 'Noto Sans', 'DejaVu Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }

  .page {
    width: 1024px;
    height: 1024px;
    padding: 8px 12px 7px 12px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    background: #f7f3ea;
  }

  /* ===== MASTHEAD ===== */
  .masthead {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .mast-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.75px;
    text-transform: uppercase;
    color: #3a4250;
    padding-bottom: 2px;
    border-bottom: 2px solid #122038;
  }
  .mast-top-right {
    color: #9e1f1b;
    font-variant-numeric: tabular-nums;
  }
  .mast-title-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    height: 64px;
    border-bottom: 1px solid #c9c0b0;
    padding-bottom: 1px;
  }
  .mast-flag {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #122038;
    color: #ffffff;
    padding: 4px 10px 4px 10px;
    border-left: 4px solid #b5241e;
    border-radius: 2px;
    line-height: 1.02;
    flex-shrink: 0;
  }
  .mast-flag-top {
    font-family: 'Noto Sans Display', 'Noto Sans', sans-serif;
    font-size: 18px;
    font-weight: 900;
    letter-spacing: 1.4px;
    color: #ffffff;
  }
  .mast-flag-bot {
    font-family: 'Noto Sans Display', 'Noto Sans', sans-serif;
    font-size: 18px;
    font-weight: 900;
    letter-spacing: 2.1px;
    color: #f4c44e;
  }
  .mast-dot {
    font-family: 'Noto Serif Display', 'Noto Serif', serif;
    font-size: 42px;
    font-weight: 900;
    color: #b5241e;
    line-height: 1;
    flex-shrink: 0;
  }
  .masthead-date {
    font-family: 'Noto Serif Display', 'Noto Serif', 'C059', Georgia, serif;
    font-size: 58px;
    font-weight: 900;
    letter-spacing: -1.1px;
    line-height: 1.36;
    white-space: nowrap;
    color: #101622;
  }
  .masthead-date .date-accent {
    color: #b5241e;
  }
  .mast-deck {
    text-align: center;
    font-family: 'Noto Serif', Georgia, serif;
    font-style: italic;
    font-size: 11px;
    font-weight: 600;
    color: #2c3545;
    line-height: 1.25;
    white-space: nowrap;
    overflow: hidden;
  }

  /* ===== STRIP 1: 9-REGION BAR ===== */
  .region-bar {
    display: grid;
    grid-template-columns: repeat(9, minmax(0, 1fr));
    gap: 4px;
    height: 20px;
  }
  .region-pill {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    border-radius: 2px;
    color: #ffffff;
    font-size: 8.4px;
    font-weight: 800;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    white-space: nowrap;
    overflow: hidden;
    padding: 0 3px;
  }
  .region-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.24);
    border-radius: 2px;
    padding: 0 4px;
    height: 13px;
    font-size: 8.6px;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
  }

  /* ===== HERO LEADS (3 WIDE CARDS) ===== */
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    height: 228px;
  }
  .hero-card {
    background: #ffffff;
    border: 1px solid #c8bfb0;
    border-top: 3px solid var(--accent);
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 1px 2px rgba(17, 22, 31, 0.07);
  }
  .hero-art {
    width: 100%;
    height: 92px;
    overflow: hidden;
    border-bottom: 1px solid #d8d0c1;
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

  /* ===== WIDE SECONDARIES (2x4 GRID) ===== */
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-rows: repeat(2, 155px);
    gap: 5px 7px;
  }
  .sec-card {
    background: #ffffff;
    border: 1px solid #c8bfb0;
    border-top: 2.5px solid var(--accent);
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 1px 1.5px rgba(17, 22, 31, 0.06);
  }
  .sec-art {
    width: 100%;
    height: 56px;
    overflow: hidden;
    border-bottom: 1px solid #dcd4c4;
    flex-shrink: 0;
  }
  .sec-body {
    flex: 1;
    padding: 4px 7px 4px 7px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
  }

  /* ===== CARD TYPOGRAPHY ===== */
  .card-meta {
    display: flex;
    align-items: center;
    gap: 4px;
    height: 14px;
    min-width: 0;
  }
  .story-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    color: #ffffff;
    font-size: 8.8px;
    font-weight: 800;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .story-num-sm {
    width: 14px;
    height: 14px;
    font-size: 8px;
  }
  .story-loc {
    font-size: 8.6px;
    font-weight: 800;
    letter-spacing: 0.45px;
    text-transform: uppercase;
    color: var(--accent);
    white-space: nowrap;
    overflow: hidden;
    flex: 1;
    min-width: 0;
  }
  .story-loc-sm {
    font-size: 8.2px;
    letter-spacing: 0.35px;
  }
  .cert-pill {
    font-size: 7.4px;
    font-weight: 800;
    letter-spacing: 0.4px;
    padding: 1px 4px;
    border-radius: 2px;
    border: 1px solid;
    flex-shrink: 0;
    line-height: 1.1;
  }
  .cert-pill-sm {
    font-size: 7px;
    padding: 0.5px 3.5px;
  }
  .cert-official {
    color: #164878;
    background: #edf5fc;
    border-color: #9dc0e0;
  }
  .cert-confirmed {
    color: #185e3c;
    background: #ebf7f0;
    border-color: #93cfa8;
  }
  .cert-reported {
    color: #7d4a09;
    background: #fdf6e6;
    border-color: #dec07c;
  }
  .cert-claim {
    color: #9e1b18;
    background: #fdeeed;
    border-color: #e09a97;
  }

  .hero-headline {
    font-family: 'Noto Serif', 'C059', Georgia, serif;
    font-size: 19.2px;
    font-weight: 800;
    line-height: 1.26;
    color: #0b111c;
    letter-spacing: -0.3px;
    overflow: hidden;
  }
  .hero-deck {
    font-size: 10.3px;
    line-height: 1.22;
    color: #2b3442;
    overflow: hidden;
  }
  .sec-headline {
    font-family: 'Noto Serif', 'C059', Georgia, serif;
    font-size: 15px;
    font-weight: 800;
    line-height: 1.25;
    color: #0b111c;
    letter-spacing: -0.26px;
    overflow: hidden;
  }
  .sec-deck {
    font-size: 9.8px;
    line-height: 1.22;
    color: #36404f;
    overflow: hidden;
  }
  .card-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #ece6da;
    padding-top: 2px;
    font-size: 8.6px;
    color: #5b6473;
    font-weight: 600;
    gap: 6px;
  }
  .card-foot-sm {
    font-size: 8.2px;
    padding-top: 1.5px;
  }
  .card-source {
    white-space: nowrap;
    overflow: hidden;
    flex: 1;
    min-width: 0;
  }
  .card-utc {
    color: #163a63;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    flex-shrink: 0;
  }

  /* ===== STRIP 2: ARCHITECTURAL BY THE NUMBERS RIBBON ===== */
  .numbers-ribbon {
    height: 36px;
    background: #102038;
    border-top: 2px solid #c9972c;
    border-radius: 3px;
    display: flex;
    align-items: center;
    padding: 0 10px;
    gap: 10px;
    color: #ffffff;
  }
  .ribbon-title {
    font-size: 8.6px;
    font-weight: 900;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    line-height: 1.12;
    color: #d9e3f2;
    padding-right: 10px;
    border-right: 1px solid rgba(255, 255, 255, 0.22);
    flex-shrink: 0;
  }
  .ribbon-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 8px;
    align-items: center;
  }
  .ribbon-item {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .ribbon-val {
    font-family: 'Noto Sans Display', 'Noto Sans', sans-serif;
    font-size: 16.5px;
    font-weight: 900;
    line-height: 1.2;
    letter-spacing: -0.4px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .ribbon-lbl {
    font-size: 8.4px;
    line-height: 1.15;
    color: #d7e1ef;
    font-weight: 600;
    overflow: hidden;
  }

  /* ===== LOWER BROADSHEET (MAP + UTC TIMELINE + 2-COL BRIEFS) ===== */
  .lower-section {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: 248px minmax(0, 1fr);
    gap: 10px;
  }
  .section-bar {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    border-bottom: 1.5px solid #122038;
    padding-bottom: 2px;
    margin-bottom: 4px;
  }
  .section-bar-title {
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    color: #122038;
  }
  .section-bar-sub {
    font-size: 8.2px;
    font-weight: 700;
    color: #5b6473;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    font-variant-numeric: tabular-nums;
  }

  .lower-left {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
  }
  .map-wrap {
    line-height: 0;
  }
  .world-map-svg {
    display: block;
    width: 248px;
    height: 110px;
  }
  .timeline-box {
    display: flex;
    flex-direction: column;
    margin-top: 4px;
    flex: 1;
    min-height: 0;
  }
  .tl-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex: 1;
  }
  .tl-row {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 9.6px;
    line-height: 1.15;
    color: #1e2633;
  }
  .tl-time {
    font-family: 'Noto Sans Mono', 'DejaVu Sans Mono', monospace;
    font-size: 8.8px;
    font-weight: 700;
    color: #163a63;
    width: 31px;
    flex-shrink: 0;
  }
  .tl-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .tl-text {
    white-space: nowrap;
    overflow: hidden;
    flex: 1;
    min-width: 0;
    font-weight: 500;
  }

  .lower-right {
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
  }
  .brief-cols {
    flex: 1;
    min-height: 0;
    min-width: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 10px;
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
    align-items: center;
    gap: 5px;
    font-size: 10.65px;
    line-height: 1.2;
    color: #161d28;
    border-bottom: 1px solid #ebe4d7;
    padding: 1px 0;
    min-width: 0;
  }
  .brief-item:last-child {
    border-bottom: none;
  }
  .brief-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 14px;
    border-radius: 2px;
    color: #ffffff;
    font-size: 8.4px;
    font-weight: 800;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .brief-text {
    overflow: hidden;
    white-space: nowrap;
    flex: 1;
    min-width: 0;
  }
  .brief-text strong {
    font-weight: 800;
    color: #0d1420;
  }
  .brief-src {
    color: #5c6574;
    font-size: 9.6px;
    font-weight: 600;
  }

  /* ===== DATE CHECK FOOTER ===== */
  .footer {
    border-top: 1.5px solid #122038;
    padding-top: 3px;
    display: flex;
    flex-direction: column;
    gap: 1.5px;
  }
  .date-check-line {
    display: flex;
    align-items: baseline;
    gap: 5px;
  }
  .date-check-badge {
    background: #b5241e;
    color: #ffffff;
    font-size: 8.2px;
    font-weight: 900;
    letter-spacing: 0.5px;
    padding: 1px 5px;
    border-radius: 2px;
    flex-shrink: 0;
    text-transform: uppercase;
  }
  .date-check-copy {
    font-size: 9.9px;
    line-height: 1.24;
    color: #1c2430;
    overflow: hidden;
  }
  .date-check-copy strong {
    color: #0d1420;
  }
  .date-check-excl {
    color: #9e1f1b;
    font-weight: 800;
  }
  .footer-legend {
    display: flex;
    justify-content: space-between;
    font-size: 8.2px;
    color: #596272;
    font-weight: 600;
  }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="mast-top">
        <span>${esc(data.meta.kickerLeft)}</span>
        <span class="mast-top-right">${totalStories} STORIES · ${data.regions.length} REGIONS · ${esc(data.meta.editionTag)}</span>
      </div>
      <div class="mast-title-row">
        <div class="mast-flag" aria-label="World News">
          <span class="mast-flag-top">WORLD</span>
          <span class="mast-flag-bot">NEWS</span>
        </div>
        <span class="mast-dot">·</span>
        <h1 class="masthead-date check-fit" data-audit="masthead-date">Friday <span class="date-accent">27 November 2026</span></h1>
      </div>
      <p class="mast-deck check-fit" data-audit="masthead-deck">${esc(data.meta.deck)}</p>
    </header>

    <section class="region-bar" aria-label="Regional Story Distribution">
      ${regionPillsHtml}
    </section>

    <section class="hero-grid" aria-label="Lead Stories">
      ${heroesHtml}
    </section>

    <section class="sec-grid" aria-label="Major Secondary Stories">
      ${secondariesHtml}
    </section>

    <section class="numbers-ribbon" aria-label="By The Numbers">
      <div class="ribbon-title">BY THE<br/>NUMBERS</div>
      <div class="ribbon-grid">${ribbonMetricsHtml}</div>
    </section>

    <section class="lower-section" aria-label="World Map, Timeline and Regional Briefs">
      <div class="lower-left">
        <div>
          <div class="section-bar">
            <span class="section-bar-title">Where It Happened</span>
            <span class="section-bar-sub">${data.mapPins.length} Key Locations</span>
          </div>
          <div class="map-wrap">${mapSvg}</div>
        </div>
        <div class="timeline-box">
          <div class="section-bar">
            <span class="section-bar-title">Day in UTC</span>
            <span class="section-bar-sub">${esc(data.meta.utcSpan)}</span>
          </div>
          <ul class="tl-list">${timelineHtml}</ul>
        </div>
      </div>

      <div class="lower-right">
        <div class="section-bar">
          <span class="section-bar-title">Also on Friday 27 November — Stories ${firstBriefId}–${lastBriefId}</span>
          <span class="section-bar-sub">${data.briefs.length} Regional Briefs · Named Sources</span>
        </div>
        <div class="brief-cols">
          <ul class="brief-list">${renderBriefList(leftBriefs)}</ul>
          <ul class="brief-list">${renderBriefList(rightBriefs)}</ul>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div class="date-check-line">
        <span class="date-check-badge">DATE CHECK</span>
        <p class="date-check-copy check-fit" data-audit="date-check-copy"><strong>Every story occurred or was first reported on Friday 27 November 2026 (UTC).</strong> <span class="date-check-excl">EXCLUDED (NOT 27 NOV):</span> ${esc(data.dateCheck.excludedSummary)}</p>
      </div>
      <div class="footer-legend">
        <span>OFFICIAL = government, military, court or organiser · CONFIRMED = verified close/score/wires · REPORTED = wire report · CLAIM = unverified side statement.</span>
        <span>Full-day edition · Fri 27 Nov 2026</span>
      </div>
    </footer>
  </main>
</body>
</html>`;
}
