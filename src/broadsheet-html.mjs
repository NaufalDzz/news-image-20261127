// Self-contained HTML5 + CSS layout generator for the 1024x1024
// Friday 27 November 2026 World News Broadsheet (v2 — 300px-optimized bright editorial edition).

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

  const ribbonMetricsHtml = data.numbersRibbon
    .map(
      (m, idx) => `
      <div class="stat-card" style="border-top-color:${m.accent}">
        <span class="stat-val check-fit" data-audit="ribbon-val-${idx}" style="color:${m.accent}">${esc(m.value)}</span>
        <span class="stat-lbl check-fit" data-audit="ribbon-lbl-${idx}">${esc(m.label)}</span>
      </div>`
    )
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

  const timelineHtml = data.timeline
    .map(
      (t, idx) => `
      <span class="utc-item check-fit" data-audit="tl-${idx}">
        <strong class="utc-clock">${esc(t.utc)}</strong> ${esc(t.label)}
      </span>`
    )
    .join('<span class="utc-sep">·</span>');

  const heroesHtml = data.heroes
    .map((story) => {
      const regColor = regionColorMap[story.region] ?? '#1a365d';
      const artSvg = renderPosterIllustration(story.artKey, {
        bannerText: story.bannerText,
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
            <span class="card-source check-fit" data-audit="hero-src-${story.id}">${esc(story.source)}</span>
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
        bannerText: story.bannerText,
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
    background: #f7f4ec;
    color: #0f172a;
    font-family: 'Noto Sans', 'DejaVu Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }

  .page {
    width: 1024px;
    height: 1024px;
    padding: 7px 11px 6px 11px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    background: #f7f4ec;
  }

  /* ===== COMPACT AUTHORITATIVE MASTHEAD ===== */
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
    font-weight: 800;
    letter-spacing: 0.75px;
    text-transform: uppercase;
    color: #334155;
    padding-bottom: 2px;
    border-bottom: 2px solid #0f172a;
  }
  .mast-top-right {
    color: #991b1b;
    font-variant-numeric: tabular-nums;
  }
  .mast-title-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 56px;
    border-bottom: 1px solid #cfc6b4;
    overflow: hidden;
  }
  .masthead-date {
    font-family: 'Noto Serif Display', 'Noto Serif', Georgia, serif;
    font-size: 56px;
    font-weight: 900;
    letter-spacing: -0.6px;
    line-height: 1.34;
    white-space: nowrap;
    color: #0f172a;
  }
  .masthead-date .date-accent {
    color: #b91c1c;
  }
  .mast-deck {
    text-align: center;
    font-family: 'Noto Serif', Georgia, serif;
    font-style: italic;
    font-size: 10.7px;
    font-weight: 600;
    color: #1e293b;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
  }

  /* ===== TOP BILLBOARD BY THE NUMBERS STRIP ===== */
  .stat-strip {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 6px;
    height: 49px;
  }
  .stat-card {
    background: #ffffff;
    border: 1px solid #cfc4b0;
    border-top: 3.5px solid #1b4978;
    border-radius: 3px;
    padding: 0 6px 2px 6px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
  }
  .stat-val {
    font-family: 'Noto Sans Display', 'Noto Sans', sans-serif;
    font-size: 23.2px;
    font-weight: 900;
    line-height: 1.28;
    letter-spacing: -0.5px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
  }
  .stat-lbl {
    font-size: 8.9px;
    font-weight: 700;
    line-height: 1.15;
    color: #1e293b;
    white-space: nowrap;
    overflow: hidden;
  }

  /* ===== COMPACT REGION + HORIZONTAL UTC BAR ===== */
  .meta-strips {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .region-bar {
    display: grid;
    grid-template-columns: repeat(9, minmax(0, 1fr));
    gap: 4px;
    height: 16px;
  }
  .region-pill {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    border-radius: 2px;
    color: #ffffff;
    font-size: 8px;
    font-weight: 800;
    letter-spacing: 0.25px;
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
    padding: 0 3.5px;
    height: 11px;
    font-size: 8px;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
  }
  .utc-bar {
    height: 19px;
    background: #f2ede0;
    border: 1px solid #c7bba4;
    border-radius: 2px;
    display: flex;
    align-items: center;
    padding: 0 6px;
    gap: 6px;
  }
  .utc-badge {
    background: #0f172a;
    color: #facc15;
    font-size: 7.9px;
    font-weight: 900;
    letter-spacing: 0.55px;
    padding: 1.5px 5px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .utc-items {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 9.4px;
    font-weight: 700;
    color: #0f172a;
    white-space: nowrap;
    overflow: hidden;
    min-width: 0;
  }
  .utc-clock {
    font-family: 'Noto Sans Mono', 'DejaVu Sans Mono', monospace;
    font-size: 8.6px;
    font-weight: 800;
    color: #991b1b;
  }
  .utc-sep {
    color: #94a3b8;
    font-weight: 900;
    margin: 0 1px;
  }

  /* ===== HERO LEADS (3 WIDE BRIGHT POSTER CARDS) ===== */
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    height: 240px;
  }
  .hero-card {
    background: #ffffff;
    border: 1px solid #cbbda6;
    border-top: 3px solid var(--accent);
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06);
  }
  .hero-art {
    width: 100%;
    height: 108px;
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
    padding: 4px 8px 4px 8px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
  }

  /* ===== WIDE SECONDARIES (2x4 GRID) ===== */
  .sec-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-rows: repeat(2, 156px);
    gap: 5px 7px;
  }
  .sec-card {
    background: #ffffff;
    border: 1px solid #cbbda6;
    border-top: 2.5px solid var(--accent);
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 1px 1.5px rgba(15, 23, 42, 0.05);
  }
  .sec-art {
    width: 100%;
    height: 59px;
    overflow: hidden;
    flex-shrink: 0;
  }
  .sec-body {
    flex: 1;
    padding: 4px 7px 3.5px 7px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
  }

  /* ===== HIGH-CONTRAST SANS HEADLINES & AIRY DECKS ===== */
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
    font-weight: 900;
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
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--accent);
    white-space: nowrap;
    overflow: hidden;
    flex: 1;
    min-width: 0;
  }
  .story-loc-sm {
    font-size: 8px;
    letter-spacing: 0.3px;
  }
  .cert-pill {
    font-size: 7.3px;
    font-weight: 800;
    letter-spacing: 0.35px;
    padding: 1px 4px;
    border-radius: 2px;
    border: 1px solid;
    flex-shrink: 0;
    line-height: 1.08;
  }
  .cert-pill-sm {
    font-size: 6.9px;
    padding: 0.5px 3.5px;
  }
  .cert-official { color: #164878; background: #edf5fc; border-color: #9dc0e0; }
  .cert-confirmed { color: #166534; background: #ecfdf5; border-color: #86efac; }
  .cert-reported { color: #854d0e; background: #fefce8; border-color: #eab308; }
  .cert-claim { color: #991b1b; background: #fef2f2; border-color: #fca5a5; }

  .hero-headline {
    font-family: 'Noto Sans Display', 'Noto Sans', sans-serif;
    font-size: 20.4px;
    font-weight: 900;
    line-height: 1.2;
    color: #0b1220;
    letter-spacing: -0.42px;
    text-wrap: balance;
    overflow: hidden;
  }
  .hero-deck {
    font-size: 10.3px;
    line-height: 1.22;
    color: #334155;
    font-weight: 500;
    overflow: hidden;
  }
  .sec-headline {
    font-family: 'Noto Sans Display', 'Noto Sans', sans-serif;
    font-size: 14.7px;
    font-weight: 800;
    line-height: 1.24;
    color: #0b1220;
    letter-spacing: -0.32px;
    text-wrap: balance;
    overflow: hidden;
  }
  .sec-deck {
    font-size: 9.6px;
    line-height: 1.22;
    color: #3f4b5b;
    font-weight: 500;
    overflow: hidden;
  }
  .card-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #ece5d8;
    padding-top: 2px;
    font-size: 8.4px;
    color: #5b6473;
    font-weight: 600;
    gap: 6px;
  }
  .card-foot-sm {
    font-size: 8px;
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

  /* ===== LOWER BROADSHEET (BIGGER WORLD MAP + 22 SPACIOUS BRIEFS) ===== */
  .lower-section {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: 268px minmax(0, 1fr);
    gap: 11px;
  }
  .section-bar {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    border-bottom: 1.5px solid #0f172a;
    padding-bottom: 2px;
    margin-bottom: 4px;
  }
  .section-bar-title {
    font-size: 9px;
    font-weight: 900;
    letter-spacing: 0.65px;
    text-transform: uppercase;
    color: #0f172a;
  }
  .section-bar-sub {
    font-size: 8.2px;
    font-weight: 700;
    color: #526071;
    letter-spacing: 0.25px;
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
    width: 268px;
    height: 158px;
  }
  .legend-box {
    background: #ffffff;
    border: 1px solid #d4cbb8;
    border-radius: 3px;
    padding: 5px 7px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .legend-title {
    font-size: 8px;
    font-weight: 900;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    color: #0f172a;
  }
  .legend-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3px 6px;
    font-size: 8.2px;
    color: #334155;
    font-weight: 600;
    line-height: 1.15;
  }
  .legend-item {
    display: flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
    overflow: hidden;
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
    align-items: center;
    gap: 5px;
    font-size: 10.7px;
    line-height: 1.22;
    color: #111827;
    border-bottom: 1px solid #e8e0d0;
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
    width: 17px;
    height: 15px;
    border-radius: 2px;
    color: #ffffff;
    font-size: 8.6px;
    font-weight: 900;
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
    color: #0b1220;
  }
  .brief-src {
    color: #5b6473;
    font-size: 9.4px;
    font-weight: 600;
  }

  /* ===== DATE CHECK FOOTER ===== */
  .footer {
    border-top: 1.5px solid #0f172a;
    padding-top: 3px;
    display: flex;
    flex-direction: column;
    gap: 1.5px;
  }
  .date-check-line {
    display: flex;
    align-items: baseline;
    gap: 6px;
  }
  .date-check-badge {
    background: #b91c1c;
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
    font-size: 9.8px;
    line-height: 1.22;
    color: #1e293b;
    overflow: hidden;
  }
  .date-check-copy strong { color: #0f172a; }
  .date-check-excl { color: #991b1b; font-weight: 800; }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="mast-top">
        <span>${esc(data.meta.kickerLeft)}</span>
        <span class="mast-top-right">${totalStories} DATED STORIES · ${data.regions.length} REGIONS · ${esc(data.meta.editionTag)}</span>
      </div>
      <div class="mast-title-wrap">
        <h1 class="masthead-date check-fit" data-audit="masthead-date">Friday <span class="date-accent">27 November 2026</span></h1>
      </div>
      <p class="mast-deck check-fit" data-audit="masthead-deck">${esc(data.meta.deck)}</p>
    </header>

    <section class="stat-strip" aria-label="By The Numbers">
      ${ribbonMetricsHtml}
    </section>

    <section class="meta-strips" aria-label="Regions and UTC Timeline">
      <div class="region-bar">${regionPillsHtml}</div>
      <div class="utc-bar">
        <span class="utc-badge">DAY IN UTC</span>
        <div class="utc-items">${timelineHtml}</div>
      </div>
    </section>

    <section class="hero-grid" aria-label="Lead Stories">
      ${heroesHtml}
    </section>

    <section class="sec-grid" aria-label="Major Secondary Stories">
      ${secondariesHtml}
    </section>

    <section class="lower-section" aria-label="World Map and Regional Briefs">
      <div class="lower-left">
        <div>
          <div class="section-bar">
            <span class="section-bar-title">Where It Happened</span>
            <span class="section-bar-sub">${data.mapPins.length} Key Locations</span>
          </div>
          <div class="map-wrap">${mapSvg}</div>
        </div>
        <div class="legend-box">
          <div class="legend-title">Sourcing &amp; Certainty Key</div>
          <div class="legend-grid">
            <div class="legend-item check-fit" data-audit="leg-1"><span class="cert-pill cert-pill-sm cert-official">OFFICIAL</span><span>Gov / Court</span></div>
            <div class="legend-item check-fit" data-audit="leg-2"><span class="cert-pill cert-pill-sm cert-confirmed">CONFIRMED</span><span>Final Score</span></div>
            <div class="legend-item check-fit" data-audit="leg-3"><span class="cert-pill cert-pill-sm cert-reported">REPORTED</span><span>Wire Report</span></div>
            <div class="legend-item check-fit" data-audit="leg-4"><span class="cert-pill cert-pill-sm cert-claim">CLAIM</span><span>Unverified</span></div>
          </div>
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
        <span class="date-check-badge">Date Check</span>
        <p class="date-check-copy check-fit" data-audit="date-check">
          <strong>Every story occurred or was first reported on Friday 27 November 2026 (UTC).</strong>
          <span class="date-check-excl">EXCLUDED (NOT 27 NOV):</span> ${esc(data.dateCheck.excludedSummary)}
        </p>
      </div>
    </footer>
  </main>
</body>
</html>`;
}
