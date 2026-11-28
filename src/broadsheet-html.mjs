// Self-contained HTML5 + CSS layout generator for the 1024x1024
// Friday 27 November 2026 World News Broadsheet (v4 Pass 2 — Full-Width Masthead, >=9px Floor, Symmetric 8+8+8).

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
  if (certainty === 'ON RECORD') return 'cert-onrecord';
  if (certainty === 'CLAIM' || certainty === 'OFFICIAL / CLAIM') return 'cert-claim';
  return 'cert-reported';
}

export function renderBroadsheetHtml(data) {
  const regionColorMap = Object.fromEntries(data.regions.map((r) => [r.id, r.color]));
  const totalStories = data.heroes.length + data.secondaries.length + data.briefs.length;

  const regionPillsHtml = data.regions
    .map(
      (r) => `
      <span class="region-pill check-fit" data-audit="region-${esc(r.id)}" style="background:${r.color}">
        <span>${esc(r.label)}</span><span class="region-num">${r.count}</span>
      </span>`
    )
    .join('');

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
      const regColor = regionColorMap[story.region] ?? '#0f1d33';
      const artSvg = renderPosterIllustration(story.artKey, {
        id: story.id,
        cornerTag: story.cornerTag,
        accent: regColor,
      });
      return `
      <article class="hero-card" style="--accent:${regColor}">
        <div class="hero-art">${artSvg}</div>
        <div class="hero-rule"></div>
        <div class="hero-body">
          <div class="card-meta">
            <span class="card-beat check-fit" data-audit="hero-beat-${story.id}">${esc(story.beat)}</span>
            <span class="cert-pill ${certaintyClass(story.certainty)}">${esc(story.certainty)}</span>
          </div>
          <h2 class="hero-headline check-fit" data-audit="hero-hl-${story.id}">${esc(story.headline)}</h2>
          <p class="hero-deck check-fit" data-audit="hero-deck-${story.id}">${esc(story.deck)}</p>
          <p class="hero-why check-fit" data-audit="hero-why-${story.id}"><span class="why-tag">WHY IT MATTERS</span> ${esc(story.why)}</p>
          <div class="card-source check-fit" data-audit="hero-src-${story.id}">${esc(story.source)}</div>
        </div>
      </article>`;
    })
    .join('');

  const secondariesHtml = data.secondaries
    .map((story) => {
      const regColor = regionColorMap[story.region] ?? '#0f1d33';
      const artSvg = renderPosterIllustration(story.artKey, {
        id: story.id,
        cornerTag: story.cornerTag,
        accent: regColor,
      });
      return `
      <article class="sec-card" style="--accent:${regColor}">
        <div class="sec-art">${artSvg}</div>
        <div class="sec-rule"></div>
        <div class="sec-body">
          <div class="card-meta">
            <span class="card-beat card-beat-sm check-fit" data-audit="sec-beat-${story.id}">${esc(story.beat)}</span>
            <span class="cert-pill cert-pill-sm ${certaintyClass(story.certainty)}">${esc(story.certainty)}</span>
          </div>
          <h3 class="sec-headline check-fit" data-audit="sec-hl-${story.id}">${esc(story.headline)}</h3>
          <p class="sec-deck check-fit" data-audit="sec-deck-${story.id}">${esc(story.deck)}</p>
          <div class="card-source card-source-sm check-fit" data-audit="sec-src-${story.id}">${esc(story.source)}</div>
        </div>
      </article>`;
    })
    .join('');

  // Strictly symmetric 24 briefs: 8 + 8 + 8
  const col1 = data.briefs.slice(0, 8);
  const col2 = data.briefs.slice(8, 16);
  const col3 = data.briefs.slice(16, 24);

  const renderBriefCol = (items) =>
    items
      .map((b) => {
        const regColor = regionColorMap[b.region] ?? '#0f1d33';
        return `
        <li class="brief-row check-fit" data-audit="brief-${b.id}">
          <span class="brief-num" style="background:${regColor}">${b.id}</span>
          <span class="brief-line"><strong class="brief-city">${esc(b.location)}</strong> ${esc(b.text)}</span>
        </li>`;
      })
      .join('');

  const mapSvg = renderWorldMapSvg(data.mapPins, regionColorMap);

  const earlierHtml = data.dateCheck.earlierDays
    .map((e) => `${esc(e.label)} <strong class="dc-date">${esc(e.date)}</strong>`)
    .join(' · ');

  const upcomingHtml = data.dateCheck.notYetHappened
    .map((e) => `${esc(e.label)} <strong class="dc-date">${esc(e.date)}</strong>`)
    .join(' · ');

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
    background: #ffffff;
    color: #0f1d33;
    font-family: 'Noto Sans', 'DejaVu Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }

  .page {
    width: 1024px;
    height: 1024px;
    display: flex;
    flex-direction: column;
    background: #ffffff;
  }

  /* ===== SLIM FULL-BLEED DARK-NAVY TOP BAR ===== */
  .top-bar {
    height: 21px;
    background: #0f1d33;
    padding: 0 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-shrink: 0;
  }
  .top-bar-left {
    color: #f8fafc;
    font-size: 10.2px;
    font-weight: 900;
    letter-spacing: 0.9px;
    text-transform: uppercase;
  }
  .top-bar-right {
    color: #fbbf24;
    font-size: 10.4px;
    font-weight: 900;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    font-variant-numeric: tabular-nums;
  }

  /* ===== PURE-WHITE EDITORIAL BODY ===== */
  .body-wrap {
    flex: 1;
    min-height: 0;
    padding: 1px 12px 6px 12px;
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  /* ===== FULL-WIDTH ULTRA-BOLD SERIF MASTHEAD (~95% WIDTH!) ===== */
  .masthead {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    flex-shrink: 0;
  }
  .masthead-date {
    font-family: 'Noto Serif', Georgia, serif;
    font-size: 74px;
    font-weight: 900;
    letter-spacing: -0.5px;
    line-height: 1.32;
    color: #091324;
    -webkit-text-stroke: 0.5px #091324;
    white-space: nowrap;
    margin: -15px 0 -14px 0;
  }
  .mast-deck {
    font-family: 'Noto Serif', Georgia, serif;
    font-style: italic;
    font-size: 13.4px;
    font-weight: 700;
    color: #991b1b;
    line-height: 1.24;
    white-space: nowrap;
    overflow: hidden;
    max-width: 100%;
  }

  /* ===== SPACED 11-REGION PILL STRIP (~95% WIDTH) ===== */
  .region-strip {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 4px;
    flex-wrap: nowrap;
    width: 100%;
    height: 18px;
  }
  .region-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 3.5px;
    height: 17px;
    padding: 0 7px;
    border-radius: 8.5px;
    color: #ffffff;
    font-size: 9.2px;
    font-weight: 900;
    letter-spacing: 0.15px;
    text-transform: uppercase;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .region-num {
    opacity: 0.95;
    font-weight: 900;
  }

  /* ===== SLIM FRIDAY IN UTC WIRE STRIP ===== */
  .utc-bar {
    height: 20px;
    background: #0f1d33;
    border-radius: 2px;
    display: flex;
    align-items: center;
    padding: 0 8px;
    gap: 8px;
    flex-shrink: 0;
  }
  .utc-badge {
    color: #fbbf24;
    font-size: 9.4px;
    font-weight: 900;
    letter-spacing: 0.55px;
    text-transform: uppercase;
    flex-shrink: 0;
  }
  .utc-items {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10.2px;
    font-weight: 600;
    color: #f1f5f9;
    white-space: nowrap;
    overflow: hidden;
    min-width: 0;
  }
  .utc-clock {
    font-family: 'Noto Sans Mono', 'DejaVu Sans Mono', monospace;
    font-size: 9.9px;
    font-weight: 900;
    color: #fbbf24;
  }
  .utc-sep {
    color: #64748b;
    font-weight: 900;
  }

  /* ===== TIER 1: 3 AIRY HERO LEADS + DARK-NAVY THE DAY IN NUMBERS ===== */
  .tier1-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) 202px;
    gap: 9px;
    height: 254px;
    flex-shrink: 0;
    padding-bottom: 5px;
    border-bottom: 1.5px solid #cbd5e1;
  }
  .hero-card {
    background: #ffffff;
    display: flex;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
  }
  .hero-art {
    width: 100%;
    height: 98px;
    border-radius: 2px;
    overflow: hidden;
    flex-shrink: 0;
  }
  .hero-art svg, .sec-art svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .hero-rule {
    height: 2.5px;
    background: var(--accent);
    margin: 3px 0 3.5px 0;
    flex-shrink: 0;
  }
  .hero-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
    gap: 1.5px;
  }
  .card-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 4px;
    min-width: 0;
  }
  .card-beat {
    font-size: 9.4px;
    font-weight: 900;
    letter-spacing: 0.25px;
    text-transform: uppercase;
    color: var(--accent);
    white-space: nowrap;
    overflow: hidden;
    min-width: 0;
  }
  .card-beat-sm {
    font-size: 9.0px;
    letter-spacing: 0.1px;
  }
  .cert-pill {
    font-size: 9.0px;
    font-weight: 900;
    letter-spacing: 0.15px;
    padding: 0.5px 4px;
    border-radius: 2px;
    color: #ffffff;
    flex-shrink: 0;
    line-height: 1.12;
    text-transform: uppercase;
  }
  .cert-pill-sm {
    font-size: 9.0px;
    padding: 0px 3.5px;
  }
  .cert-official { background: #166534; }
  .cert-confirmed { background: #1d4ed8; }
  .cert-reported { background: #475569; }
  .cert-onrecord { background: #6b21a8; }
  .cert-claim { background: #b91c1c; }

  .hero-headline {
    font-family: 'Noto Serif', Georgia, serif;
    font-size: 20.6px;
    font-weight: 900;
    line-height: 1.22;
    color: #070e1a;
    -webkit-text-stroke: 0.28px #070e1a;
    letter-spacing: -0.35px;
    overflow: hidden;
  }
  .hero-deck {
    font-size: 11.0px;
    line-height: 1.22;
    color: #111827;
    font-weight: 500;
    overflow: hidden;
  }
  .hero-why {
    font-size: 10.3px;
    line-height: 1.18;
    color: #0f172a;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
  }
  .why-tag {
    color: #b91c1c;
    font-weight: 900;
    letter-spacing: 0.2px;
    margin-right: 2px;
  }
  .card-source {
    font-size: 9.2px;
    color: #475569;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
  }
  .card-source-sm {
    font-size: 9.0px;
  }

  /* ===== DARK-NAVY THE DAY IN NUMBERS SIDEBAR ===== */
  .numbers-sidebar {
    background: #0f1d33;
    border-radius: 2.5px;
    padding: 7px 10px 6px 10px;
    display: flex;
    flex-direction: column;
    color: #ffffff;
  }
  .numbers-title {
    font-size: 10.4px;
    font-weight: 900;
    letter-spacing: 0.65px;
    text-transform: uppercase;
    color: #fbbf24;
    border-bottom: 1.5px solid #2b4568;
    padding-bottom: 3.5px;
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
  .num-row:last-child { border-bottom: none; }
  .num-val {
    font-family: 'Noto Serif', Georgia, serif;
    font-size: 23.0px;
    font-weight: 900;
    line-height: 1.26;
    letter-spacing: -0.3px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
  }
  .num-lbl {
    font-size: 10.4px;
    font-weight: 600;
    line-height: 1.16;
    color: #edf2f7;
    white-space: nowrap;
    overflow: hidden;
  }

  /* ===== TIER 2: 10 AIRY ILLUSTRATED SECONDARIES (2x5, ZERO DEAD VOID!) ===== */
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    grid-template-rows: repeat(2, 161px);
    gap: 6px 9px;
    flex-shrink: 0;
    padding-bottom: 4px;
    border-bottom: 1.5px solid #cbd5e1;
  }
  .sec-card {
    background: #ffffff;
    display: flex;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
  }
  .sec-art {
    width: 100%;
    height: 62px;
    border-radius: 2px;
    overflow: hidden;
    flex-shrink: 0;
  }
  .sec-rule {
    height: 2px;
    background: var(--accent);
    margin: 2px 0 2.5px 0;
    flex-shrink: 0;
  }
  .sec-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
    gap: 1px;
  }
  .sec-headline {
    font-family: 'Noto Serif', Georgia, serif;
    font-size: 15.0px;
    font-weight: 900;
    line-height: 1.18;
    color: #070e1a;
    -webkit-text-stroke: 0.2px #070e1a;
    letter-spacing: -0.3px;
    overflow: hidden;
  }
  .sec-deck {
    font-size: 10.4px;
    line-height: 1.22;
    color: #111827;
    font-weight: 500;
    overflow: hidden;
  }

  /* ===== TIER 3: 24 STRICTLY SYMMETRIC SINGLE-LINE BRIEFS (8+8+8) + WORLD MAP ===== */
  .lower-section {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .lower-head-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 216px;
    gap: 7px;
    align-items: baseline;
    flex-shrink: 0;
  }
  .lower-title {
    font-size: 10.4px;
    font-weight: 900;
    letter-spacing: 0.45px;
    text-transform: uppercase;
    color: #0f1d33;
  }
  .map-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .map-title {
    font-size: 9.6px;
    font-weight: 900;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    color: #0f1d33;
  }
  .map-sub {
    font-size: 9.0px;
    font-weight: 700;
    color: #334155;
  }

  .lower-main {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) 216px;
    gap: 6px;
    align-items: stretch;
  }
  .brief-col {
    list-style: none;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
    min-width: 0;
    padding: 1px 0;
  }
  .brief-row {
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
  }
  .brief-num {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 17px;
    height: 15px;
    border-radius: 2px;
    color: #ffffff;
    font-size: 9.0px;
    font-weight: 900;
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .brief-line {
    font-size: 10.5px;
    font-weight: 500;
    letter-spacing: -0.22px;
    color: #0b1220;
    white-space: nowrap;
    overflow: hidden;
    min-width: 0;
  }
  .brief-city {
    font-weight: 900;
    color: #070e1a;
    margin-right: 1px;
  }
  .map-col {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 0;
  }
  .world-map-svg {
    display: block;
    width: 216px;
    height: 160px;
  }

  /* ===== FULL-WIDTH DATE CHECK BANNER ===== */
  .date-check-bar {
    background: #fef6f5;
    border: 1.5px solid #dc2626;
    border-radius: 2.5px;
    padding: 4px 7px;
    display: flex;
    align-items: center;
    gap: 7px;
    flex-shrink: 0;
  }
  .dc-badge {
    background: #dc2626;
    color: #ffffff;
    font-size: 9.6px;
    font-weight: 900;
    letter-spacing: 0.4px;
    padding: 3px 6.5px;
    border-radius: 2px;
    text-transform: uppercase;
    flex-shrink: 0;
  }
  .dc-lines {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .dc-line {
    font-size: 10.0px;
    font-weight: 500;
    letter-spacing: -0.12px;
    color: #1e293b;
    line-height: 1.24;
    white-space: nowrap;
    overflow: hidden;
  }
  .dc-lead {
    color: #991b1b;
    font-weight: 900;
    margin-right: 3px;
  }
  .dc-date {
    color: #991b1b;
    font-weight: 800;
  }

  /* ===== CLEAN FOOTER & HOW SURE LEGEND (>= 9.0px FLOOR!) ===== */
  .page-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-size: 9.0px;
    color: #334155;
    font-weight: 600;
    flex-shrink: 0;
  }
  .how-sure {
    display: flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
    overflow: hidden;
  }
  .hs-label {
    font-weight: 900;
    color: #0f1d33;
    letter-spacing: 0.25px;
  }
  .hs-tag {
    font-weight: 900;
    font-size: 9.0px;
  }
  .hs-official { color: #166534; }
  .hs-confirmed { color: #1d4ed8; }
  .hs-reported { color: #475569; }
  .hs-onrecord { color: #6b21a8; }
  .hs-claim { color: #b91c1c; }
  .footer-right {
    white-space: nowrap;
    color: #334155;
    font-weight: 700;
  }
</style>
</head>
<body>
  <main class="page">
    <div class="top-bar">
      <span class="top-bar-left">${esc(data.meta.kickerLeft)}</span>
      <span class="top-bar-right check-fit" data-audit="top-count">${totalStories} VERIFIED STORIES · ${data.regions.length} REGIONS · ${data.meta.fieldsCount} FIELDS · ${esc(data.meta.editionTag)}</span>
    </div>

    <div class="body-wrap">
      <header class="masthead">
        <h1 class="masthead-date check-fit" data-audit="masthead-date">Friday 27 November 2026</h1>
        <p class="mast-deck check-fit" data-audit="masthead-deck">${esc(data.meta.deck)}</p>
        <div class="region-strip" aria-label="Stories by Region">${regionPillsHtml}</div>
      </header>

      <section class="utc-bar" aria-label="Friday in UTC">
        <span class="utc-badge">FRIDAY IN UTC</span>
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

      <section class="lower-section" aria-label="24 More Stories by Region and World Map">
        <div class="lower-head-grid">
          <div class="lower-title">Also on Friday 27 November: ${data.briefs.length} More Stories by Region</div>
          <div class="map-head">
            <span class="map-title">Where It Happened</span>
            <span class="map-sub">pins = stories 1–13</span>
          </div>
        </div>
        <div class="lower-main">
          <ul class="brief-col">${renderBriefCol(col1)}</ul>
          <ul class="brief-col">${renderBriefCol(col2)}</ul>
          <ul class="brief-col">${renderBriefCol(col3)}</ul>
          <div class="map-col">${mapSvg}</div>
        </div>
      </section>

      <section class="date-check-bar" aria-label="Date Check Exclusions">
        <span class="dc-badge">DATE CHECK</span>
        <div class="dc-lines">
          <div class="dc-line check-fit" data-audit="dc-earlier"><span class="dc-lead">Left out, earlier days:</span>${earlierHtml}</div>
          <div class="dc-line check-fit" data-audit="dc-upcoming"><span class="dc-lead">Left out, not yet happened:</span>${upcomingHtml}</div>
        </div>
      </section>

      <footer class="page-footer">
        <div class="how-sure check-fit" data-audit="how-sure">
          <span class="hs-label">HOW SURE:</span>
          <span class="hs-tag hs-official">OFFICIAL</span> authority’s record ·
          <span class="hs-tag hs-confirmed">CONFIRMED</span> 2+ outlets ·
          <span class="hs-tag hs-reported">REPORTED</span> named wire ·
          <span class="hs-tag hs-onrecord">ON RECORD</span> named official ·
          <span class="hs-tag hs-claim">CLAIM</span> unverified
        </div>
        <div class="footer-right check-fit" data-audit="footer-right">All ${totalStories} stories: Fri 27 Nov 2026 (UTC). Drawn scenes, not photos.</div>
      </footer>
    </div>
  </main>
</body>
</html>`;
}
