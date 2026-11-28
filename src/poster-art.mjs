// Rich atmospheric editorial SVG illustrations for Friday 27 November 2026 (v3 Pass 2).
// Upgraded Hero #2 (sharp NYSE pediment + S&P +1.60% pill), Hero #3 (large burning Pacific Archer
// + banking naval jet + billowing smoke), Sec #11 (large dynamic leaping skater + 114.81 scoreboard),
// and Sec #13 (trilateral defense summit podium + 3 bold flags SA/PK/TR).

function esc(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function cityBadge({ id, cityTag, accent = '#0e1c30', compact = false }) {
  const label = `${cityTag}`;
  const charW = compact ? 5.6 : 6.1;
  const h = compact ? 15 : 17;
  const r = compact ? 6.2 : 7;
  const pillW = Math.round(r * 2 + 8 + label.length * charW);
  const textX = r * 2 + 5;
  return `
    <g>
      <rect x="5" y="4.5" width="${pillW}" height="${h}" rx="3" fill="#0b1526" fill-opacity="0.92" stroke="#ffffff" stroke-opacity="0.24" stroke-width="0.7" />
      <circle cx="${5 + r + 2}" cy="${4.5 + h / 2}" r="${r - 0.6}" fill="${accent}" />
      <text x="${5 + r + 2}" y="${4.5 + h / 2 + 0.4}" text-anchor="middle" dominant-baseline="central"
            font-family="'Noto Sans', sans-serif" font-size="${compact ? 7.8 : 8.8}" font-weight="900" fill="#ffffff">${id}</text>
      <text x="${5 + textX + 2}" y="${4.5 + h / 2 + 0.4}" dominant-baseline="central"
            font-family="'Noto Sans', sans-serif" font-size="${compact ? 7.7 : 8.5}" font-weight="900"
            letter-spacing="0.35" fill="#f8fafc">${esc(label)}</text>
    </g>`;
}

function heroBottomBanner({ width, height, barH = 22, bg = '#facc15', fg = '#0b1220', text, size = 12.2 }) {
  const y = height - barH;
  return `
    <g>
      <rect x="0" y="${y}" width="${width}" height="${barH}" fill="${bg}" />
      <line x1="0" y1="${y}" x2="${width}" y2="${y}" stroke="#0b1220" stroke-width="1.3" stroke-opacity="0.35" />
      <text x="${width / 2}" y="${y + barH / 2 + 0.6}" text-anchor="middle" dominant-baseline="central"
            font-family="'Noto Sans Display', 'Noto Sans', sans-serif" font-size="${size}" font-weight="900"
            fill="${fg}" letter-spacing="0.35">${esc(text)}</text>
    </g>`;
}

function secCornerBadge({ width, height, text, bg = '#facc15', fg = '#0b1220' }) {
  const pillW = Math.max(66, Math.round(text.length * 6.8 + 14));
  const pillH = 16.5;
  const x = width - pillW - 5;
  const y = height - pillH - 4;
  return `
    <g>
      <rect x="${x}" y="${y}" width="${pillW}" height="${pillH}" rx="2.5" fill="${bg}" stroke="#0b1220" stroke-width="1.1" />
      <text x="${x + pillW / 2}" y="${y + pillH / 2 + 0.5}" text-anchor="middle" dominant-baseline="central"
            font-family="'Noto Sans Display', 'Noto Sans', sans-serif" font-size="9.5" font-weight="900"
            fill="${fg}" letter-spacing="0.25">${esc(text)}</text>
    </g>`;
}

// HERO 1: Wellington Harbour + Beehive + 130-seat Parliament Hemicycle
function renderNzParliament({ id, cityTag, bannerText, accent }) {
  const seats = [];
  const rows = [
    { r: 19, count: 16 },
    { r: 26, count: 22 },
    { r: 33, count: 28 },
    { r: 40, count: 32 },
    { r: 47, count: 32 },
  ];
  for (const row of rows) {
    for (let i = 0; i < row.count; i += 1) {
      const frac = i / (row.count - 1);
      const angle = Math.PI - frac * Math.PI;
      const cx = 174 + Math.cos(angle) * row.r;
      const cy = 76 - Math.sin(angle) * row.r;
      let fill = '#dc2626';
      if (frac > 0.445 && frac <= 0.505) fill = '#eab308';
      else if (frac > 0.505) fill = '#1d4ed8';
      seats.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.4" fill="${fill}" />`);
    }
  }

  return `<svg viewBox="0 0 258 114" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="nzSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1e3a5f" />
        <stop offset="55%" stop-color="#4e79a7" />
        <stop offset="100%" stop-color="#dbeafe" />
      </linearGradient>
    </defs>
    <rect width="258" height="92" fill="url(#nzSky)" />
    <path d="M 0,67 L 42,49 L 96,59 L 146,51 L 210,57 L 258,47 L 258,92 L 0,92 Z" fill="#2c4a6b" opacity="0.65" />
    <rect y="76" width="258" height="16" fill="#1b3654" />
    <line x1="8" y1="83" x2="88" y2="83" stroke="#93c5fd" stroke-width="1" opacity="0.4" />
    <!-- Iconic Wellington Beehive -->
    <g fill="#f3efe4" stroke="#0f172a" stroke-width="1.2">
      <rect x="14" y="71" width="54" height="21" fill="#334155" />
      <polygon points="18,71 64,71 60,60 22,60" />
      <polygon points="22,60 60,60 56,49 26,49" />
      <polygon points="26,49 56,49 52,39 30,39" />
      <polygon points="30,39 52,39 48,30 34,30" />
      <polygon points="35,30 47,30 44,23 38,23" fill="#475569" />
    </g>
    <g stroke="#1e293b" stroke-width="1.5">
      <line x1="20" y1="65.5" x2="62" y2="65.5" /><line x1="24" y1="54.5" x2="58" y2="54.5" />
      <line x1="28" y1="44" x2="54" y2="44" /><line x1="32" y1="34.5" x2="50" y2="34.5" />
    </g>
    <path d="M 118,79 A 56,56 0 0 1 230,79 Z" fill="#ffffff" fill-opacity="0.94" stroke="#0f172a" stroke-width="1" />
    ${seats.join('')}
    <line x1="174" y1="18" x2="174" y2="79" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="3,2" />
    <rect x="190" y="4.5" width="62" height="16" rx="2.5" fill="#b91c1c" stroke="#ffffff" stroke-width="0.6" stroke-opacity="0.4" />
    <text x="221" y="13" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans', sans-serif" font-size="8.2" font-weight="900" fill="#ffffff">66 NEEDED</text>
    <rect x="104" y="77.5" width="142" height="13" rx="2" fill="#0b1526" />
    <text x="175" y="84.3" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans', sans-serif" font-size="8.1" font-weight="900" fill="#ffffff">
      <tspan fill="#fca5a5">58 OPP</tspan> · <tspan fill="#fde047">7 TOP</tspan> · <tspan fill="#93c5fd">65 GOV</tspan>
    </text>
    ${cityBadge({ id, cityTag, accent })}
    ${heroBottomBanner({ width: 258, height: 114, barH: 22, bg: '#facc15', fg: '#0b1220', text: bannerText, size: 12.2 })}
  </svg>`;
}

// HERO 2: Sharp Wall St Neoclassical NYSE Pediment + Glowing Emerald Rally Chart + Clean Pill
function renderWallStreetRally({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 258 114" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="nySky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0b172a" />
        <stop offset="65%" stop-color="#1b3559" />
        <stop offset="100%" stop-color="#2c527a" />
      </linearGradient>
      <linearGradient id="nyArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#22c55e" stop-opacity="0.48" />
        <stop offset="100%" stop-color="#22c55e" stop-opacity="0.04" />
      </linearGradient>
    </defs>
    <rect width="258" height="92" fill="url(#nySky)" />
    <!-- Subtle Manhattan financial skyline -->
    <g fill="#132640" stroke="#28466d" stroke-width="0.6">
      <rect x="116" y="22" width="24" height="70" /><rect x="146" y="12" width="28" height="80" />
      <rect x="180" y="28" width="24" height="64" /><rect x="210" y="16" width="38" height="76" />
    </g>
    <!-- Illuminated trading tower windows -->
    <g fill="#fde68a" opacity="0.6">
      <rect x="121" y="28" width="4" height="3" /><rect x="130" y="28" width="4" height="3" />
      <rect x="152" y="20" width="4" height="3" /><rect x="162" y="20" width="4" height="3" />
      <rect x="152" y="30" width="4" height="3" /><rect x="162" y="38" width="4" height="3" />
      <rect x="218" y="24" width="5" height="3" /><rect x="230" y="24" width="5" height="3" />
      <rect x="218" y="34" width="5" height="3" /><rect x="230" y="42" width="5" height="3" />
    </g>
    <!-- Sharp Marble Neoclassical NYSE Pediment & 6 Fluted Columns -->
    <g stroke="#0b1526" stroke-width="1.1">
      <polygon points="8,41 60,21 112,41" fill="#f1ece1" />
      <polygon points="22,38 60,25 98,38" fill="#cbd5e1" stroke="none" />
      <rect x="10" y="41" width="100" height="5.5" fill="#d6d0c0" />
      <rect x="14" y="46.5" width="92" height="40.5" fill="#172538" />
      <rect x="18" y="46.5" width="7" height="40.5" fill="#f5f2ea" />
      <rect x="33" y="46.5" width="7" height="40.5" fill="#f5f2ea" />
      <rect x="48" y="46.5" width="7" height="40.5" fill="#f5f2ea" />
      <rect x="65" y="46.5" width="7" height="40.5" fill="#f5f2ea" />
      <rect x="80" y="46.5" width="7" height="40.5" fill="#f5f2ea" />
      <rect x="95" y="46.5" width="7" height="40.5" fill="#f5f2ea" />
      <rect x="6" y="87" width="108" height="5" fill="#64748b" />
    </g>
    <!-- Crisp draped US flag -->
    <rect x="37" y="54" width="46" height="24" fill="#ffffff" stroke="#0f172a" stroke-width="0.9" />
    <g fill="#dc2626">
      <rect x="37" y="54" width="46" height="3.4" /><rect x="37" y="60.8" width="46" height="3.4" />
      <rect x="37" y="67.6" width="46" height="3.4" /><rect x="37" y="74.4" width="46" height="3.4" />
    </g>
    <rect x="37" y="54" width="19" height="13.5" fill="#1e3a8a" />
    <!-- Glowing emerald rally area + rising candlesticks + thick upward trend -->
    <polygon points="110,87 136,75 162,64 188,49 216,35 244,23 244,92 110,92" fill="url(#nyArea)" />
    <g fill="#4ade80" stroke="#14532d" stroke-width="0.6">
      <rect x="128" y="70" width="7" height="16" /><rect x="154" y="60" width="7" height="18" />
      <rect x="180" y="46" width="7" height="20" /><rect x="206" y="34" width="7" height="20" />
      <rect x="232" y="23" width="7" height="22" />
    </g>
    <polyline points="110,87 136,75 162,64 188,49 216,35 244,23" fill="none" stroke="#4ade80" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" />
    <polygon points="231,20 250,19 243,35" fill="#4ade80" />
    <!-- Cleanly inset S&P +1.60% badge (6px margin from right edge) -->
    <rect x="172" y="4.5" width="79" height="16.5" rx="2.5" fill="#064e3b" stroke="#4ade80" stroke-width="1" />
    <text x="211.5" y="13.1" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans Display', sans-serif" font-size="9.2" font-weight="900" fill="#bbf7d0">S&amp;P +1.60%</text>
    ${cityBadge({ id, cityTag, accent })}
    ${heroBottomBanner({ width: 258, height: 114, barH: 22, bg: '#15803d', fg: '#ffffff', text: bannerText, size: 11.8 })}
  </svg>`;
}

// HERO 3: Enlarged Dramatic Burning Pacific Archer + Banking Naval Jet + Ocean Waves
function renderHormuzOman({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 258 114" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="omanSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2e1627" />
        <stop offset="52%" stop-color="#a8430b" />
        <stop offset="100%" stop-color="#f7c873" />
      </linearGradient>
      <linearGradient id="omanSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#193456" />
        <stop offset="100%" stop-color="#091526" />
      </linearGradient>
    </defs>
    <rect width="258" height="53" fill="url(#omanSky)" />
    <rect y="53" width="258" height="39" fill="url(#omanSea)" />
    <!-- Iranian & Omani rocky headlands -->
    <path d="M 0,55 L 26,40 L 58,47 L 76,55 Z" fill="#52321b" />
    <path d="M 196,55 L 226,38 L 248,43 L 258,39 L 258,55 Z" fill="#422715" />
    <text x="8" y="52.5" font-family="'Noto Sans', sans-serif" font-size="7.5" font-weight="900" fill="#fef3c7">IRAN</text>
    <text x="225" y="52.5" font-family="'Noto Sans', sans-serif" font-size="7.5" font-weight="900" fill="#fef3c7">OMAN</text>
    <!-- Banking US naval aircraft silhouette cleanly centered in open sky -->
    <polygon points="140,34 162,30 174,23 169,32 182,36 162,37 153,42 157,35" fill="#0f172a" />
    <line x1="122" y1="36" x2="139" y2="34" stroke="#fef08a" stroke-width="1.1" stroke-dasharray="3,2" opacity="0.78" />
    <!-- Huge billowing smoke plume rising from stern -->
    <ellipse cx="54" cy="39" rx="22" ry="12" fill="#18181b" opacity="0.94" />
    <ellipse cx="76" cy="24" rx="27" ry="12" fill="#27272a" opacity="0.88" />
    <ellipse cx="104" cy="13" rx="26" ry="10" fill="#3f3f46" opacity="0.74" />
    <!-- Dramatic orange/gold stern explosion -->
    <polygon points="34,62 48,32 64,54 55,63" fill="#ea580c" />
    <polygon points="40,62 49,40 58,60" fill="#fde047" />
    <!-- Large unmistakable Pacific Archer hull spanning width -->
    <polygon points="22,60 214,60 225,82 32,82" fill="#0b1322" stroke="#475569" stroke-width="0.9" />
    <rect x="30" y="73" width="187" height="8.5" fill="#dc2626" />
    <!-- Bridge superstructure + containers -->
    <rect x="44" y="40" width="32" height="20" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.3" />
    <rect x="50" y="45" width="20" height="5" fill="#0f172a" />
    <rect x="86" y="49" width="29" height="11" fill="#475569" stroke="#0f172a" stroke-width="0.8" />
    <rect x="119" y="49" width="29" height="11" fill="#334155" stroke="#0f172a" stroke-width="0.8" />
    <rect x="152" y="49" width="29" height="11" fill="#475569" stroke="#0f172a" stroke-width="0.8" />
    <text x="132" y="69.5" text-anchor="middle" font-family="'Noto Sans', sans-serif" font-size="7.6" font-weight="900" fill="#f8fafc" letter-spacing="0.8">PACIFIC ARCHER</text>
    <!-- Crisp sea swells & fire reflection -->
    <path d="M 6,87 Q 34,83 62,87 T 118,87 T 174,87 T 230,87" fill="none" stroke="#93c5fd" stroke-width="1.3" opacity="0.55" />
    <line x1="28" y1="84" x2="78" y2="84" stroke="#f59e0b" stroke-width="1.8" opacity="0.65" />
    <!-- Cleanly inset IRGC claim badge -->
    <rect x="145" y="4.5" width="106" height="16" rx="2.5" fill="#7f1d1d" stroke="#facc15" stroke-width="0.9" />
    <text x="198" y="13" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans', sans-serif" font-size="7.6" font-weight="900" fill="#fef08a">IRGC CLAIM · UNVERIFIED</text>
    ${cityBadge({ id, cityTag, accent })}
    ${heroBottomBanner({ width: 258, height: 114, barH: 22, bg: '#b91c1c', fg: '#ffffff', text: bannerText, size: 11.8 })}
  </svg>`;
}

// SEC 4: Shanghai Midnight Financial District + Soaring CSI 300 Chart
function renderChinaStocksSurge({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 196 63" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0b172a" />
        <stop offset="100%" stop-color="#1e3a5f" />
      </linearGradient>
    </defs>
    <rect width="196" height="63" fill="url(#shSky)" />
    <g fill="#162b46" stroke="#335175" stroke-width="0.6">
      <rect x="8" y="30" width="14" height="33" /><rect x="26" y="22" width="16" height="41" />
      <rect x="66" y="24" width="16" height="39" /><rect x="86" y="34" width="14" height="29" />
    </g>
    <rect x="51" y="9" width="3" height="54" fill="#e11d48" />
    <circle cx="52.5" cy="21" r="4.6" fill="#f43f5e" stroke="#fecdd3" stroke-width="0.7" />
    <circle cx="52.5" cy="36" r="6" fill="#e11d48" stroke="#fecdd3" stroke-width="0.7" />
    <polygon points="43,63 52.5,42 62,63" fill="#9f1239" />
    <polygon points="94,59 116,52 136,43 156,30 176,18 190,10 190,63 94,63" fill="#ef4444" fill-opacity="0.28" />
    <polyline points="94,59 116,52 136,43 156,30 176,18 190,10" fill="none" stroke="#facc15" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
    <polygon points="178,8 194,7 188,20" fill="#facc15" />
    ${cityBadge({ id, cityTag, accent, compact: true })}
    ${secCornerBadge({ width: 196, height: 63, text: bannerText, bg: '#facc15', fg: '#0b1220' })}
  </svg>`;
}

// SEC 5: US Air Force Cyber Operations — Military Command Center + Breached Server Rack
function renderUsafCloudBreach({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 196 63" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="afSky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#091529" />
        <stop offset="100%" stop-color="#1d3b66" />
      </linearGradient>
    </defs>
    <rect width="196" height="63" fill="url(#afSky)" />
    <g stroke="#38bdf8" stroke-opacity="0.22" stroke-width="0.8">
      <line x1="0" y1="20" x2="196" y2="20" /><line x1="0" y1="40" x2="196" y2="40" />
      <line x1="48" y1="0" x2="48" y2="63" /><line x1="98" y1="0" x2="98" y2="63" /><line x1="148" y1="0" x2="148" y2="63" />
      <circle cx="136" cy="32" r="22" fill="none" /><circle cx="136" cy="32" r="12" fill="none" />
    </g>
    <g>
      <rect x="12" y="23" width="26" height="38" rx="2" fill="#0f172a" stroke="#60a5fa" stroke-width="0.9" />
      <rect x="16" y="28" width="18" height="3.2" fill="#38bdf8" />
      <rect x="16" y="34.5" width="18" height="3.2" fill="#ef4444" />
      <rect x="16" y="41" width="18" height="3.2" fill="#38bdf8" />
      <rect x="16" y="47.5" width="18" height="3.2" fill="#ef4444" />
      <rect x="44" y="28" width="26" height="33" rx="2" fill="#0f172a" stroke="#60a5fa" stroke-width="0.9" />
      <rect x="48" y="33" width="18" height="3.2" fill="#ef4444" />
      <rect x="48" y="39.5" width="18" height="3.2" fill="#38bdf8" />
      <rect x="48" y="46" width="18" height="3.2" fill="#38bdf8" />
    </g>
    <polygon points="64,48 94,32 108,21 98,37 110,44 92,42 80,53 84,43" fill="#e2e8f0" stroke="#0f172a" stroke-width="0.9" />
    <circle cx="138" cy="31" r="17" fill="none" stroke="#ef4444" stroke-width="1.6" stroke-dasharray="4,3" />
    <circle cx="138" cy="31" r="8" fill="#dc2626" fill-opacity="0.4" stroke="#f87171" stroke-width="1.4" />
    <path d="M 70,36 L 106,33 L 114,38 L 138,31" fill="none" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round" />
    <rect x="148" y="6" width="43" height="13.5" rx="2" fill="#991b1b" />
    <text x="169.5" y="13.2" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans', sans-serif" font-size="7.4" font-weight="900" fill="#fef08a">BREACH</text>
    ${cityBadge({ id, cityTag, accent, compact: true })}
    ${secCornerBadge({ width: 196, height: 63, text: bannerText, bg: '#dc2626', fg: '#ffffff' })}
  </svg>`;
}

// SEC 6: Walldorf Twilight Glass Campus + Illuminated Neural Grid (SAP AI Restructure)
function renderSapAiCuts({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 196 63" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sapSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#132540" />
        <stop offset="100%" stop-color="#3b5b84" />
      </linearGradient>
    </defs>
    <rect width="196" height="63" fill="url(#sapSky)" />
    <rect x="10" y="22" width="68" height="41" fill="#0f233d" stroke="#60a5fa" stroke-width="1" />
    <rect x="82" y="31" width="44" height="32" fill="#173052" stroke="#60a5fa" stroke-width="0.9" />
    <g fill="#7dd3fc">
      <rect x="16" y="27" width="9" height="4.5" /><rect x="29" y="27" width="9" height="4.5" /><rect x="42" y="27" width="9" height="4.5" />
      <rect x="16" y="35" width="9" height="4.5" /><rect x="42" y="35" width="9" height="4.5" /><rect x="56" y="35" width="9" height="4.5" />
      <rect x="16" y="43" width="9" height="4.5" /><rect x="29" y="43" width="9" height="4.5" />
      <rect x="88" y="37" width="8" height="4.5" /><rect x="100" y="37" width="8" height="4.5" />
      <rect x="88" y="45" width="8" height="4.5" />
    </g>
    <g fill="#ef4444" opacity="0.85">
      <rect x="56" y="27" width="9" height="4.5" /><rect x="29" y="35" width="9" height="4.5" />
      <rect x="42" y="43" width="9" height="4.5" /><rect x="112" y="37" width="8" height="4.5" />
    </g>
    <g stroke="#facc15" stroke-width="1.3" opacity="0.85">
      <line x1="138" y1="20" x2="162" y2="14" /><line x1="138" y1="20" x2="162" y2="30" />
      <line x1="162" y1="14" x2="184" y2="22" /><line x1="162" y1="30" x2="184" y2="22" />
    </g>
    <g fill="#facc15">
      <circle cx="138" cy="20" r="3" /><circle cx="162" cy="14" r="3" />
      <circle cx="162" cy="30" r="3" /><circle cx="184" cy="22" r="3" />
    </g>
    <text x="162" y="24" text-anchor="middle" font-family="'Noto Sans Display', sans-serif" font-size="10.5" font-weight="900" fill="#ffffff">AI</text>
    ${cityBadge({ id, cityTag, accent, compact: true })}
    ${secCornerBadge({ width: 196, height: 63, text: bannerText, bg: '#facc15', fg: '#0b1220' })}
  </svg>`;
}

// SEC 7: Buenos Aires Congress Dome at Golden Hour + Unanimous 141-0 Seal
function renderArgentinaCentralBank({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 196 63" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="argSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1d6fa5" />
        <stop offset="55%" stop-color="#7dd3fc" />
        <stop offset="100%" stop-color="#fef3c7" />
      </linearGradient>
    </defs>
    <rect width="196" height="63" fill="url(#argSky)" />
    <circle cx="70" cy="36" r="22" fill="#fde047" opacity="0.35" />
    <g stroke="#0f172a" stroke-width="1">
      <path d="M 48,38 C 48,16 92,16 92,38 Z" fill="#1f6f68" />
      <rect x="68" y="9" width="4" height="9" fill="#eab308" />
      <rect x="18" y="38" width="104" height="25" fill="#e7e2d5" />
      <rect x="28" y="43" width="7" height="20" fill="#334155" />
      <rect x="44" y="43" width="7" height="20" fill="#334155" />
      <rect x="60" y="43" width="7" height="20" fill="#334155" />
      <rect x="76" y="43" width="7" height="20" fill="#334155" />
      <rect x="92" y="43" width="7" height="20" fill="#334155" />
    </g>
    <rect x="134" y="7" width="56" height="30" rx="3" fill="#0f172a" fill-opacity="0.90" stroke="#94a3b8" stroke-width="0.9" />
    <text x="162" y="19.5" text-anchor="middle" font-family="'Noto Sans Display', sans-serif" font-size="13" font-weight="900" fill="#4ade80">141–0</text>
    <text x="162" y="31" text-anchor="middle" font-family="'Noto Sans', sans-serif" font-size="7.0" font-weight="800" fill="#e2e8f0">UNANIMOUS</text>
    ${cityBadge({ id, cityTag, accent, compact: true })}
    ${secCornerBadge({ width: 196, height: 63, text: bannerText, bg: '#b84c27', fg: '#ffffff' })}
  </svg>`;
}

// SEC 8: Dramatic Sahel Dusk — Darfur Ridge & Village Silhouettes with Smoke
function renderDarfurRaids({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 196 63" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="darfurSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#451a03" />
        <stop offset="48%" stop-color="#c2410c" />
        <stop offset="100%" stop-color="#fdba74" />
      </linearGradient>
    </defs>
    <rect width="196" height="63" fill="url(#darfurSky)" />
    <path d="M 0,43 L 44,32 L 96,40 L 148,30 L 196,38 L 196,63 L 0,63 Z" fill="#7c2d12" />
    <ellipse cx="52" cy="25" rx="16" ry="6.5" fill="#1c1917" opacity="0.80" />
    <ellipse cx="68" cy="16" rx="20" ry="7" fill="#292524" opacity="0.68" />
    <ellipse cx="144" cy="24" rx="15" ry="6" fill="#1c1917" opacity="0.74" />
    <g fill="#1c0d07">
      <rect x="16" y="43" width="18" height="20" /><polygon points="11,44 25,32 39,44" />
      <rect x="56" y="45" width="18" height="18" /><polygon points="51,46 65,34 79,46" />
      <rect x="100" y="42" width="20" height="21" /><polygon points="95,43 110,31 125,43" />
      <rect x="148" y="44" width="18" height="19" /><polygon points="143,45 157,33 171,45" />
    </g>
    <polygon points="42,60 49,42 56,60" fill="#ea580c" />
    <polygon points="45,60 49,48 53,60" fill="#fef08a" />
    <polygon points="130,60 136,44 142,60" fill="#ea580c" />
    ${cityBadge({ id, cityTag, accent, compact: true })}
    ${secCornerBadge({ width: 196, height: 63, text: bannerText, bg: '#991b1b', fg: '#ffffff' })}
  </svg>`;
}

// SEC 9: Twilight Tokyo Skyline + Glowing Tokyo Tower + Rising Nikkei Curve
function renderTokyoCpiNikkei({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 196 63" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tyoSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1e1b4b" />
        <stop offset="60%" stop-color="#7f1d1d" />
        <stop offset="100%" stop-color="#fca5a5" />
      </linearGradient>
    </defs>
    <rect width="196" height="63" fill="url(#tyoSky)" />
    <polygon points="94,63 132,30 142,30 180,63" fill="#312e81" opacity="0.55" />
    <polygon points="126,36 132,30 142,30 148,36 142,34 137,37 132,34" fill="#f8fafc" opacity="0.7" />
    <g fill="#0f172a">
      <rect x="8" y="36" width="16" height="27" /><rect x="28" y="28" width="14" height="35" />
      <rect x="76" y="34" width="16" height="29" /><rect x="96" y="40" width="14" height="23" />
    </g>
    <g stroke="#fb7185" stroke-width="2" fill="none">
      <path d="M 46,63 L 56,34 L 60,10 L 64,34 L 74,63" />
      <line x1="50" y1="48" x2="70" y2="48" /><line x1="54" y1="34" x2="66" y2="34" />
    </g>
    <polyline points="112,50 134,42 154,32 184,16" fill="none" stroke="#4ade80" stroke-width="3.2" stroke-linecap="round" />
    <polygon points="175,14 189,13 184,24" fill="#4ade80" />
    <rect x="116" y="5" width="74" height="14" rx="2" fill="#064e3b" stroke="#4ade80" stroke-width="0.8" />
    <text x="153" y="12.5" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans', sans-serif" font-size="8.0" font-weight="900" fill="#bbf7d0">NIKKEI +2.11%</text>
    ${cityBadge({ id, cityTag, accent, compact: true })}
    ${secCornerBadge({ width: 196, height: 63, text: bannerText, bg: '#facc15', fg: '#0b1220' })}
  </svg>`;
}

// SEC 10: Valencia GP Twilight Track — Checkered Wave + Crimson #93 Helmet
function renderMarquezRetirement({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 196 63" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gpSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2c0d16" />
        <stop offset="100%" stop-color="#991b1b" />
      </linearGradient>
    </defs>
    <rect width="196" height="40" fill="url(#gpSky)" />
    <rect y="40" width="196" height="23" fill="#1e293b" />
    <g>
      <rect x="0" y="38" width="18" height="4" fill="#ffffff" /><rect x="18" y="38" width="18" height="4" fill="#dc2626" />
      <rect x="36" y="38" width="18" height="4" fill="#ffffff" /><rect x="54" y="38" width="18" height="4" fill="#dc2626" />
      <rect x="72" y="38" width="18" height="4" fill="#ffffff" /><rect x="90" y="38" width="18" height="4" fill="#dc2626" />
      <rect x="108" y="38" width="18" height="4" fill="#ffffff" /><rect x="126" y="38" width="18" height="4" fill="#dc2626" />
      <rect x="144" y="38" width="18" height="4" fill="#ffffff" /><rect x="162" y="38" width="18" height="4" fill="#dc2626" />
      <rect x="180" y="38" width="16" height="4" fill="#ffffff" />
    </g>
    <g opacity="0.9">
      <rect x="148" y="6" width="9" height="7.5" fill="#ffffff" /><rect x="157" y="6" width="9" height="7.5" fill="#0f172a" />
      <rect x="166" y="6" width="9" height="7.5" fill="#ffffff" /><rect x="175" y="6" width="9" height="7.5" fill="#0f172a" />
      <rect x="148" y="13.5" width="9" height="7.5" fill="#0f172a" /><rect x="157" y="13.5" width="9" height="7.5" fill="#ffffff" />
      <rect x="166" y="13.5" width="9" height="7.5" fill="#0f172a" /><rect x="175" y="13.5" width="9" height="7.5" fill="#ffffff" />
    </g>
    <line x1="16" y1="27" x2="66" y2="27" stroke="#fde047" stroke-width="2" opacity="0.7" />
    <line x1="28" y1="34" x2="64" y2="34" stroke="#fb923c" stroke-width="1.8" opacity="0.6" />
    <path d="M 66,50 C 64,25 78,12 104,12 C 124,12 134,24 134,38 L 128,50 L 70,50 Z" fill="#dc2626" stroke="#ffffff" stroke-width="1.5" />
    <path d="M 98,21 L 131,24 L 128,34 L 96,34 Z" fill="#0f172a" />
    <text x="74" y="45" font-family="'Noto Sans Display', sans-serif" font-size="15.5" font-weight="900" fill="#fef08a">93</text>
    ${cityBadge({ id, cityTag, accent, compact: true })}
    ${secCornerBadge({ width: 196, height: 63, text: bannerText, bg: '#facc15', fg: '#0b1220' })}
  </svg>`;
}

// SEC 11: Spotlight-Swept Ice Arena — Large Dynamic Leaping Skater + Glowing 114.81 Scoreboard
function renderMalininWorldRecord({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 196 63" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="iceArena" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#081224" />
        <stop offset="60%" stop-color="#17345a" />
        <stop offset="100%" stop-color="#bae6fd" />
      </linearGradient>
    </defs>
    <rect width="196" height="63" fill="url(#iceArena)" />
    <rect y="43" width="196" height="20" fill="#e0f2fe" />
    <!-- Dramatic arena spotlights & rink boards -->
    <polygon points="28,0 64,0 102,45 10,45" fill="#38bdf8" opacity="0.24" />
    <polygon points="88,0 120,0 144,45 64,45" fill="#ffffff" opacity="0.16" />
    <line x1="0" y1="43" x2="196" y2="43" stroke="#0284c7" stroke-width="1.5" />
    <!-- Sweeping gold ice trail -->
    <path d="M 8,57 Q 84,38 186,54" fill="none" stroke="#eab308" stroke-width="3.2" />
    <path d="M 18,60 Q 90,46 176,58" fill="none" stroke="#0ea5e9" stroke-width="1.4" />
    <!-- Large dynamic leaping figure-skater silhouette -->
    <g fill="#0b1526" stroke="#f8fafc" stroke-width="1.1" stroke-linejoin="round">
      <circle cx="62" cy="14" r="5" />
      <!-- Sweeping torso + outstretched arms + soaring landing leg -->
      <path d="M 58,20 L 71,18 L 76,34 L 84,50 L 77,52 L 66,38 L 54,48 L 48,44 L 58,31 L 34,26 L 36,21 L 58,23 Z" />
      <path d="M 70,21 L 98,12 L 100,17 L 72,27 Z" />
    </g>
    <!-- Glowing arena scoreboard right -->
    <rect x="108" y="6" width="82" height="31" rx="3" fill="#0b1526" stroke="#38bdf8" stroke-width="1.2" />
    <text x="149" y="14.5" text-anchor="middle" font-family="'Noto Sans', sans-serif" font-size="6.8" font-weight="900" fill="#93c5fd" letter-spacing="0.4">WORLD RECORD</text>
    <text x="149" y="30" text-anchor="middle" font-family="'Noto Sans Display', sans-serif" font-size="16" font-weight="900" fill="#facc15">114.81</text>
    ${cityBadge({ id, cityTag, accent, compact: true })}
    ${secCornerBadge({ width: 196, height: 63, text: bannerText, bg: '#0284c7', fg: '#ffffff' })}
  </svg>`;
}

// SEC 12: Floodlit Rainy Melbourne Oval — North Melbourne AFLW 3-Peat 44–18
function renderAflwThreePeat({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 196 63" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="melSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0b1526" />
        <stop offset="100%" stop-color="#1e3a5f" />
      </linearGradient>
    </defs>
    <rect width="196" height="41" fill="url(#melSky)" />
    <rect y="41" width="196" height="22" fill="#15803d" />
    <rect y="49" width="196" height="14" fill="#166534" />
    <polygon points="28,10 6,41 58,41" fill="#fef08a" opacity="0.16" />
    <polygon points="102,10 76,41 130,41" fill="#fef08a" opacity="0.14" />
    <rect x="22" y="8" width="12" height="4.5" fill="#fef08a" />
    <rect x="96" y="8" width="12" height="4.5" fill="#fef08a" />
    <g stroke="#ffffff" stroke-width="2" stroke-linecap="round">
      <line x1="48" y1="20" x2="48" y2="49" /><line x1="64" y1="20" x2="64" y2="49" />
      <line x1="36" y1="29" x2="36" y2="49" /><line x1="76" y1="29" x2="76" y2="49" />
    </g>
    <g stroke="#bae6fd" stroke-width="0.9" opacity="0.55">
      <line x1="18" y1="21" x2="12" y2="34" /><line x1="42" y1="16" x2="36" y2="29" />
      <line x1="84" y1="18" x2="78" y2="31" /><line x1="112" y1="24" x2="106" y2="37" />
      <line x1="26" y1="40" x2="20" y2="51" /><line x1="94" y1="38" x2="88" y2="49" />
    </g>
    <rect x="118" y="6" width="72" height="28" rx="2.5" fill="#0b1526" stroke="#60a5fa" stroke-width="1" />
    <text x="125" y="16.5" font-family="'Noto Sans', sans-serif" font-size="8.6" font-weight="900" fill="#60a5fa">NM</text>
    <text x="183" y="16.5" text-anchor="end" font-family="'Noto Sans Display', sans-serif" font-size="10.2" font-weight="900" fill="#facc15">44</text>
    <text x="125" y="28" font-family="'Noto Sans', sans-serif" font-size="8.6" font-weight="800" fill="#cbd5e1">MEL</text>
    <text x="183" y="28" text-anchor="end" font-family="'Noto Sans Display', sans-serif" font-size="10.2" font-weight="800" fill="#e2e8f0">18</text>
    ${cityBadge({ id, cityTag, accent, compact: true })}
    ${secCornerBadge({ width: 196, height: 63, text: bannerText, bg: '#2563eb', fg: '#ffffff' })}
  </svg>`;
}

// SEC 13: Islamabad Trilateral Defense Summit — Dark Conference Hall + 3 Bold Flags (SA, PK, TR)
function renderIslamabadDefenseTalks({ id, cityTag, bannerText, accent }) {
  return `<svg viewBox="0 0 196 63" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="isbHall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f2338" />
        <stop offset="65%" stop-color="#1e3a56" />
        <stop offset="100%" stop-color="#334155" />
      </linearGradient>
    </defs>
    <rect width="196" height="63" fill="url(#isbHall)" />
    <!-- Subtle architectural hall pillars -->
    <g fill="#0b1726" opacity="0.45">
      <rect x="6" y="0" width="12" height="63" /><rect x="178" y="0" width="12" height="63" />
    </g>
    <!-- Flagpoles (cleanly framed below 13 ISLAMABAD pill & above 3-WAY TALKS badge) -->
    <g stroke="#cbd5e1" stroke-width="1.2">
      <line x1="19" y1="23.5" x2="19" y2="54" />
      <line x1="73" y1="23.5" x2="73" y2="54" />
      <line x1="127" y1="23.5" x2="127" y2="54" />
    </g>
    <!-- 3 Large Bold Unmistakable National Flags (Saudi, Pakistan, Turkey) — 100% unobstructed -->
    <!-- Saudi Arabia -->
    <g stroke="#0f172a" stroke-width="0.9">
      <rect x="20" y="24" width="42" height="17.5" rx="1.5" fill="#15803d" />
      <line x1="26" y1="30.5" x2="56" y2="30.5" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" />
      <line x1="29" y1="36" x2="53" y2="36" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" />
    </g>
    <!-- Pakistan -->
    <g stroke="#0f172a" stroke-width="0.9">
      <rect x="74" y="24" width="42" height="17.5" rx="1.5" fill="#14532d" />
      <rect x="74" y="24" width="11" height="17.5" fill="#ffffff" />
      <circle cx="100" cy="32.7" r="4.6" fill="#ffffff" stroke="none" />
      <circle cx="102" cy="31.8" r="3.9" fill="#14532d" stroke="none" />
    </g>
    <!-- Turkey -->
    <g stroke="#0f172a" stroke-width="0.9">
      <rect x="128" y="24" width="42" height="17.5" rx="1.5" fill="#dc2626" />
      <circle cx="144" cy="32.7" r="4.6" fill="#ffffff" stroke="none" />
      <circle cx="146" cy="32.7" r="3.8" fill="#dc2626" stroke="none" />
      <polygon points="152,32.7 153.8,30.7 154.3,32.7 156.4,33.2 154.3,34.4 153.8,36.2 152,34.1" fill="#ffffff" stroke="none" />
    </g>
    <!-- Curved dark mahogany summit conference table & microphones foreground -->
    <path d="M 8,63 C 30,50 158,50 180,63 Z" fill="#1c1917" stroke="#b45309" stroke-width="1.3" />
    <g stroke="#94a3b8" stroke-width="1.2">
      <line x1="48" y1="54.5" x2="51" y2="49.5" /><line x1="94" y1="52.5" x2="94" y2="47.5" /><line x1="138" y1="54.5" x2="135" y2="49.5" />
    </g>
    ${cityBadge({ id, cityTag, accent, compact: true })}
    ${secCornerBadge({ width: 196, height: 63, text: bannerText, bg: '#15803d', fg: '#ffffff' })}
  </svg>`;
}

const ART_RENDERERS = {
  'nz-parliament': renderNzParliament,
  'wall-street-rally': renderWallStreetRally,
  'hormuz-oman': renderHormuzOman,
  'china-stocks-surge': renderChinaStocksSurge,
  'usaf-cloud-breach': renderUsafCloudBreach,
  'sap-ai-cuts': renderSapAiCuts,
  'argentina-central-bank': renderArgentinaCentralBank,
  'darfur-raids': renderDarfurRaids,
  'tokyo-cpi-nikkei': renderTokyoCpiNikkei,
  'marquez-retirement': renderMarquezRetirement,
  'malinin-world-record': renderMalininWorldRecord,
  'aflw-three-peat': renderAflwThreePeat,
  'islamabad-defense-talks': renderIslamabadDefenseTalks,
};

export function renderPosterIllustration(artKey, opts) {
  const fn = ART_RENDERERS[artKey];
  if (!fn) {
    throw new Error(`Unknown poster illustration key: "${artKey}"`);
  }
  return fn(opts);
}
