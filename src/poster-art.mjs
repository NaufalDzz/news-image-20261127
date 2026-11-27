// Full-bleed flat-editorial screenprint SVG illustrations for Friday 27 November 2026.
// Every panel is a 100%-width bespoke editorial scene (no repetitive 50/50 white boxes!)
// using crisp stepped color planes and compact high-contrast corner callouts that shine at 300px.

function esc(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function cornerPill({ x, y, w, h = 18, bg = '#101d32', fg = '#ffffff', stroke = 'none', text, size = 9.4 }) {
  const strokeAttr = stroke === 'none' ? '' : ` stroke="${stroke}" stroke-width="1.2"`;
  return `
    <g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${bg}"${strokeAttr} />
      <text x="${x + w / 2}" y="${y + h / 2 + 0.5}" text-anchor="middle" dominant-baseline="central"
            font-family="'Noto Sans Display', 'Noto Sans', sans-serif" font-size="${size}" font-weight="900"
            fill="${fg}" letter-spacing="0.2">${esc(text)}</text>
    </g>`;
}

// HERO 1: Full-bleed Wellington Beehive + wide iconic 130-seat Parliament Hemicycle
function renderNzParliament() {
  const seats = [];
  const rows = [
    { r: 24, count: 16 },
    { r: 33, count: 22 },
    { r: 42, count: 28 },
    { r: 51, count: 32 },
    { r: 60, count: 32 },
  ];
  for (const row of rows) {
    for (let i = 0; i < row.count; i += 1) {
      const frac = i / (row.count - 1);
      const angle = Math.PI - frac * Math.PI;
      const cx = 190 + Math.cos(angle) * row.r;
      const cy = 78 - Math.sin(angle) * row.r;
      let fill = '#e54d42'; // 58 Opposition
      if (frac > 0.445 && frac <= 0.505) fill = '#f4c236'; // 7 Opportunity Party (balance of power)
      else if (frac > 0.505) fill = '#3b82f6'; // 65 Coalition
      seats.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.6" fill="${fill}" />`);
    }
  }

  return `<svg viewBox="0 0 326 94" xmlns="http://www.w3.org/2000/svg">
    <!-- Stepped flat Pacific twilight sky -->
    <rect width="326" height="94" fill="#152b4a" />
    <rect y="56" width="326" height="38" fill="#1b3a63" />
    <!-- Wellington harbour hills -->
    <path d="M 0,68 L 42,50 L 96,60 L 140,54 L 326,64 L 326,94 L 0,94 Z" fill="#0f213b" />
    <!-- Southern Cross stars -->
    <g fill="#f6d365">
      <circle cx="96" cy="14" r="1.8" /><circle cx="110" cy="21" r="1.4" />
      <circle cx="97" cy="29" r="1.4" /><circle cx="87" cy="21" r="1.2" />
    </g>
    <!-- Iconic Wellington Beehive Parliament silhouette (shifted cleanly left for clear separation) -->
    <g fill="#efe7da" stroke="#0c1829" stroke-width="1">
      <rect x="12" y="72" width="58" height="22" fill="#2d4c73" />
      <polygon points="16,72 66,72 62,60 20,60" />
      <polygon points="20,60 62,60 58,48 24,48" />
      <polygon points="24,48 58,48 54,37 28,37" />
      <polygon points="28,37 54,37 50,28 32,28" />
      <polygon points="33,28 49,28 45,21 37,21" fill="#3a608c" />
    </g>
    <g stroke="#152b4a" stroke-width="1.6">
      <line x1="19" y1="66" x2="63" y2="66" /><line x1="23" y1="54" x2="59" y2="54" />
      <line x1="27" y1="42" x2="55" y2="42" /><line x1="31" y1="32" x2="51" y2="32" />
    </g>
    <!-- Full wide 130-seat hemicycle -->
    <path d="M 122,79 L 258,79" stroke="#93b4d8" stroke-width="1.4" />
    ${seats.join('')}
    <!-- 66-seat majority threshold vertical rule -->
    <line x1="190" y1="10" x2="190" y2="79" stroke="#ffffff" stroke-width="1.8" stroke-dasharray="3,2" />
    <!-- High-contrast bottom chamber legend bar -->
    <rect x="102" y="80" width="178" height="12" rx="2" fill="#091322" />
    <text x="191" y="86.4" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans', sans-serif" font-size="8.4" font-weight="900" fill="#ffffff">
      <tspan fill="#fca5a5">58 OPP</tspan> · <tspan fill="#fde047">7 TOP</tspan> · <tspan fill="#93c5fd">65 COALITION</tspan>
    </text>
    <!-- Compact corner callout pills -->
    ${cornerPill({ x: 244, y: 7, w: 74, h: 20, bg: '#b5241e', fg: '#ffffff', text: '65 / 130', size: 11.4 })}
    ${cornerPill({ x: 244, y: 30, w: 74, h: 15, bg: '#f4c236', fg: '#101a2d', text: '66 NEEDED', size: 8.2 })}
  </svg>`;
}

// HERO 2: Full-bleed Wall Street NYSE skyline + sweeping emerald rally curve + ticker pills
function renderWallStreetRally() {
  return `<svg viewBox="0 0 326 94" xmlns="http://www.w3.org/2000/svg">
    <!-- Stepped archival Wall Street navy sky -->
    <rect width="326" height="94" fill="#0e2038" />
    <rect y="50" width="326" height="44" fill="#132c4c" />
    <!-- Financial skyline silhouettes across full width -->
    <g fill="#1b3c64">
      <rect x="108" y="28" width="22" height="66" />
      <rect x="134" y="18" width="26" height="76" />
      <rect x="164" y="34" width="20" height="60" />
      <rect x="234" y="22" width="28" height="72" />
      <rect x="266" y="32" width="24" height="62" />
      <rect x="294" y="14" width="26" height="80" />
    </g>
    <!-- Lit warm office window rows -->
    <g fill="#f4c236" opacity="0.55">
      <rect x="139" y="24" width="4" height="4" /><rect x="148" y="24" width="4" height="4" />
      <rect x="139" y="34" width="4" height="4" /><rect x="148" y="34" width="4" height="4" />
      <rect x="240" y="28" width="4" height="4" /><rect x="250" y="28" width="4" height="4" />
      <rect x="300" y="20" width="4" height="4" /><rect x="309" y="20" width="4" height="4" />
      <rect x="300" y="30" width="4" height="4" /><rect x="309" y="30" width="4" height="4" />
    </g>
    <!-- NYSE Neoclassical facade (left) -->
    <g fill="#d9d2c2" stroke="#0d1b2f" stroke-width="1">
      <polygon points="8,36 56,14 104,36" fill="#ebe5d8" />
      <rect x="10" y="36" width="92" height="6" />
      <rect x="16" y="42" width="9" height="44" /><rect x="32" y="42" width="9" height="44" />
      <rect x="51" y="42" width="9" height="44" /><rect x="70" y="42" width="9" height="44" />
      <rect x="86" y="42" width="9" height="44" />
      <rect x="6" y="86" width="100" height="8" fill="#9a9486" />
    </g>
    <!-- Bold full-width rally chart sweeping across skyline -->
    <polygon points="94,86 128,74 160,64 192,48 228,36 266,22 308,14 308,94 94,94" fill="#16a34a" fill-opacity="0.34" />
    <polyline points="94,86 128,74 160,64 192,48 228,36 266,22 308,14" fill="none" stroke="#4ade80" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="308" cy="14" r="5" fill="#bbf7d0" stroke="#15803d" stroke-width="2" />
    <!-- Crisp compact ticker pills -->
    ${cornerPill({ x: 112, y: 7, w: 96, h: 19, bg: '#15803d', fg: '#ffffff', text: 'S&P +1.60%', size: 10.6 })}
    ${cornerPill({ x: 214, y: 69, w: 104, h: 18, bg: '#f4c236', fg: '#101a2d', text: 'ANTHROPIC +11%', size: 9.0 })}
  </svg>`;
}

// HERO 3: Full-bleed Strait of Hormuz / Gulf of Oman maritime scene with disabled Pacific Archer + IRGC claim banner
function renderHormuzOman() {
  return `<svg viewBox="0 0 326 94" xmlns="http://www.w3.org/2000/svg">
    <!-- Stepped burnt-amber dusk sky over Gulf of Oman -->
    <rect width="326" height="24" fill="#2c3547" />
    <rect y="24" width="326" height="20" fill="#8b4222" />
    <rect y="44" width="326" height="12" fill="#d97b32" />
    <!-- Deep maritime sea -->
    <rect y="56" width="326" height="38" fill="#164060" />
    <rect y="74" width="326" height="20" fill="#10324c" />
    <!-- Oman & Iranian coastal headlands framing the Strait -->
    <path d="M 0,56 L 34,40 L 72,47 L 98,56 Z" fill="#5e3a23" />
    <path d="M 248,56 L 284,38 L 314,44 L 326,38 L 326,56 Z" fill="#4f311e" />
    <text x="16" y="53" font-family="'Noto Sans', sans-serif" font-size="7" font-weight="800" fill="#f3d4b0">IRAN COAST</text>
    <text x="274" y="53" font-family="'Noto Sans', sans-serif" font-size="7" font-weight="800" fill="#f3d4b0">OMAN</text>
    <!-- Naval radar rings around disabled bulk carrier -->
    <circle cx="152" cy="56" r="34" fill="none" stroke="#f59e0b" stroke-width="1" stroke-dasharray="4,3" opacity="0.65" />
    <circle cx="152" cy="56" r="21" fill="none" stroke="#fde047" stroke-width="1.1" opacity="0.7" />
    <!-- Smoke & propulsion strike flame at stern -->
    <ellipse cx="104" cy="36" rx="18" ry="11" fill="#334155" />
    <ellipse cx="118" cy="24" rx="22" ry="12" fill="#475569" opacity="0.88" />
    <ellipse cx="136" cy="14" rx="18" ry="9" fill="#64748b" opacity="0.7" />
    <polygon points="94,54 103,37 112,49 106,55" fill="#f97316" />
    <polygon points="98,54 103,42 108,52" fill="#fde047" />
    <!-- Full bold bulk carrier Pacific Archer silhouette -->
    <polygon points="88,57 216,57 224,69 96,69" fill="#0f172a" stroke="#94a3b8" stroke-width="1" />
    <rect x="95" y="64" width="122" height="5" fill="#b91c1c" />
    <rect x="102" y="43" width="24" height="14" fill="#f1f5f9" />
    <rect x="106" y="46" width="16" height="4" fill="#1e293b" />
    <rect x="134" y="50" width="20" height="7" fill="#64748b" />
    <rect x="158" y="50" width="20" height="7" fill="#475569" />
    <rect x="182" y="50" width="20" height="7" fill="#64748b" />
    <!-- Distant naval patrol vessel silhouette -->
    <polygon points="244,64 282,64 286,69 246,69" fill="#cbd5e1" />
    <rect x="256" y="58" width="12" height="6" fill="#94a3b8" />
    <!-- Sea wave highlights -->
    <path d="M 14,76 Q 42,72 70,76 T 126,76 T 182,76 T 238,76 T 294,76" fill="none" stroke="#38bdf8" stroke-width="1.4" opacity="0.55" />
    <!-- Compact integrated corner pills -->
    ${cornerPill({ x: 8, y: 7, w: 122, h: 17, bg: '#101d32', fg: '#ffffff', text: 'PACIFIC ARCHER DISABLED', size: 8.1 })}
    ${cornerPill({ x: 176, y: 72, w: 142, h: 16, bg: '#b5241e', fg: '#ffffff', stroke: '#fde047', text: 'IRGC MINE CLAIM · UNVERIFIED', size: 7.7 })}
  </svg>`;
}

// SECONDARY 4: Full-bleed USAF Cloud One Cyber Breach
function renderUsafCloudBreach() {
  return `<svg viewBox="0 0 243 58" xmlns="http://www.w3.org/2000/svg">
    <rect width="243" height="58" fill="#0f2038" />
    <rect y="36" width="243" height="22" fill="#173154" />
    <!-- Tactical radar / cyber grid across entire banner -->
    <g stroke="#294e7c" stroke-width="0.7">
      <line x1="0" y1="19" x2="243" y2="19" /><line x1="0" y1="38" x2="243" y2="38" />
      <line x1="48" y1="0" x2="48" y2="58" /><line x1="96" y1="0" x2="96" y2="58" />
      <line x1="144" y1="0" x2="144" y2="58" /><line x1="192" y1="0" x2="192" y2="58" />
    </g>
    <!-- Large military Cloud One centerpiece -->
    <path d="M 48,48 C 33,48 26,40 29,31 C 32,24 39,22 46,23 C 51,11 66,6 81,10 C 92,13 98,19 100,25 C 111,25 118,32 116,41 C 114,46 108,48 100,48 Z"
          fill="#dbeafe" stroke="#60a5fa" stroke-width="1.6" />
    <!-- USAF Roundel emblem -->
    <rect x="44" y="30" width="54" height="8" rx="1.5" fill="#1d4ed8" />
    <circle cx="71" cy="34" r="8" fill="#1d4ed8" stroke="#ffffff" stroke-width="1.4" />
    <polygon points="71,27.5 72.9,32.2 77.8,32.2 73.8,35.1 75.3,39.7 71,36.8 66.7,39.7 68.2,35.1 64.2,32.2 69.1,32.2" fill="#ffffff" />
    <!-- Dramatic crimson breach lightning cracking cloud + server rack right -->
    <polygon points="134,4 112,28 126,28 106,54 148,23 132,23 150,4" fill="#ef4444" stroke="#fde047" stroke-width="1.2" />
    <!-- Tactical stealth jet silhouette right -->
    <polygon points="164,46 198,35 232,46 202,44 198,52 194,44" fill="#38bdf8" opacity="0.45" />
    ${cornerPill({ x: 147, y: 6, w: 90, h: 17, bg: '#b5241e', fg: '#ffffff', text: 'CLOUD ONE BREACH', size: 8.0 })}
  </svg>`;
}

// SECONDARY 5: Full-bleed SAP Campus & AI Restructuring Pivot
function renderSapAiCuts() {
  return `<svg viewBox="0 0 243 58" xmlns="http://www.w3.org/2000/svg">
    <rect width="243" height="58" fill="#133560" />
    <rect y="40" width="243" height="18" fill="#0d2545" />
    <!-- Walldorf glass campus towers (left & center) -->
    <g fill="#1d4e89" stroke="#93c5fd" stroke-width="0.9">
      <rect x="12" y="16" width="40" height="42" />
      <rect x="56" y="24" width="32" height="34" />
    </g>
    <g fill="#bae6fd">
      <rect x="18" y="22" width="7" height="5" /><rect x="29" y="22" width="7" height="5" /><rect x="40" y="22" width="7" height="5" />
      <rect x="18" y="31" width="7" height="5" /><rect x="29" y="31" width="7" height="5" /><rect x="40" y="31" width="7" height="5" />
      <rect x="18" y="40" width="7" height="5" /><rect x="29" y="40" width="7" height="5" /><rect x="40" y="40" width="7" height="5" />
      <rect x="62" y="30" width="8" height="5" /><rect x="74" y="30" width="8" height="5" />
      <rect x="62" y="39" width="8" height="5" /><rect x="74" y="39" width="8" height="5" />
    </g>
    <!-- Golden circuit lanes into glowing AI processor -->
    <g stroke="#f4c236" stroke-width="2" fill="none">
      <path d="M 92,30 L 122,30" /><path d="M 92,39 L 114,39 L 122,34" />
    </g>
    <polygon points="118,24 128,30 118,36" fill="#f4c236" />
    <rect x="132" y="12" width="36" height="36" rx="5" fill="#0c182c" stroke="#f4c236" stroke-width="2" />
    <text x="150" y="30.5" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans Display', sans-serif" font-size="16" font-weight="900" fill="#f4c236">AI</text>
    <!-- Red downward workforce trim bars (right) -->
    <rect x="184" y="38" width="11" height="18" fill="#60a5fa" />
    <rect x="199" y="42" width="11" height="14" fill="#3b82f6" />
    <rect x="214" y="47" width="11" height="9" fill="#ef4444" />
    ${cornerPill({ x: 173, y: 6, w: 64, h: 17, bg: '#b5241e', fg: '#ffffff', text: '10,000+ CUTS', size: 8.2 })}
    ${cornerPill({ x: 173, y: 25, w: 64, h: 13, bg: '#f4c236', fg: '#101a2d', text: '~9% STAFF', size: 7.4 })}
  </svg>`;
}

// SECONDARY 6: Full-bleed Tokyo Tower + Rising Sun + Nikkei +2.11% Surge
function renderTokyoCpiNikkei() {
  return `<svg viewBox="0 0 243 58" xmlns="http://www.w3.org/2000/svg">
    <!-- Stepped warm crimson-amber Tokyo twilight -->
    <rect width="243" height="36" fill="#183e54" />
    <rect y="36" width="243" height="22" fill="#132c3d" />
    <!-- Iconic Rising Sun disc -->
    <circle cx="72" cy="30" r="24" fill="#dc2626" />
    <!-- Tokyo skyline & Tokyo Tower centerpiece -->
    <g fill="#0c1c29">
      <rect x="8" y="36" width="18" height="22" /><rect x="30" y="28" width="16" height="30" />
      <rect x="96" y="32" width="18" height="26" /><rect x="118" y="24" width="20" height="34" />
    </g>
    <g stroke="#ffffff" stroke-width="1.7" fill="none">
      <path d="M 56,56 L 68,26 L 72,6 L 76,26 L 88,56" />
      <line x1="62" y1="39" x2="82" y2="39" /><line x1="66" y1="27" x2="78" y2="27" />
    </g>
    <!-- Emerald Nikkei surge columns & gold arrow across right half -->
    <rect x="148" y="42" width="12" height="16" fill="#10b981" />
    <rect x="164" y="33" width="12" height="25" fill="#34d399" />
    <rect x="180" y="22" width="12" height="36" fill="#6ee7b7" />
    <path d="M 146,37 L 194,10" stroke="#fde047" stroke-width="3" stroke-linecap="round" />
    <polygon points="186,8 199,7 196,19" fill="#fde047" />
    ${cornerPill({ x: 162, y: 37, w: 75, h: 16, bg: '#15803d', fg: '#ffffff', text: 'NIKKEI +2.11%', size: 8.2 })}
    ${cornerPill({ x: 6, y: 6, w: 58, h: 17, bg: '#f4c236', fg: '#101a2d', text: '2.9% CPI', size: 9.2 })}
  </svg>`;
}

// SECONDARY 7: Full-bleed Buenos Aires Congress & Central Bank Printing Ban (141-0)
function renderArgentinaCentralBank() {
  return `<svg viewBox="0 0 243 58" xmlns="http://www.w3.org/2000/svg">
    <!-- Argentine sky-blue & white editorial triband backdrop -->
    <rect width="243" height="20" fill="#2e8bc8" />
    <rect y="20" width="243" height="19" fill="#f3efe6" />
    <rect y="39" width="243" height="19" fill="#2e8bc8" />
    <!-- Buenos Aires neoclassical Congress dome (left) -->
    <g fill="#1c3556" stroke="#0f1d33" stroke-width="0.9">
      <rect x="12" y="34" width="66" height="24" />
      <path d="M 27,34 C 27,18 63,18 63,34 Z" fill="#2f6c68" />
      <rect x="43" y="12" width="4" height="8" fill="#f4c236" />
      <rect x="18" y="38" width="6" height="16" fill="#e2e8f0" />
      <rect x="30" y="38" width="6" height="16" fill="#e2e8f0" />
      <rect x="42" y="38" width="6" height="16" fill="#e2e8f0" />
      <rect x="54" y="38" width="6" height="16" fill="#e2e8f0" />
      <rect x="66" y="38" width="6" height="16" fill="#e2e8f0" />
    </g>
    <!-- Giant crossed-out printing banknote in center-right -->
    <rect x="94" y="15" width="76" height="29" rx="3" fill="#ecfdf5" stroke="#065f46" stroke-width="1.8" />
    <circle cx="132" cy="29.5" r="9" fill="#10b981" fill-opacity="0.35" />
    <text x="132" y="30" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans', sans-serif" font-size="14" font-weight="900" fill="#065f46">$</text>
    <circle cx="132" cy="29.5" r="20" fill="none" stroke="#dc2626" stroke-width="4.2" />
    <line x1="118" y1="15.5" x2="146" y2="43.5" stroke="#dc2626" stroke-width="4.2" />
    ${cornerPill({ x: 174, y: 7, w: 63, h: 19, bg: '#101d32', fg: '#f4c236', text: '141–0', size: 11.4 })}
    ${cornerPill({ x: 174, y: 31, w: 63, h: 15, bg: '#b5241e', fg: '#ffffff', text: 'PRINT BAN', size: 8.0 })}
  </svg>`;
}

// SECONDARY 8: Full-bleed East Darfur Bright Dusk Amber-Ochre Sky & Village Silhouettes
function renderDarfurRaids() {
  return `<svg viewBox="0 0 243 58" xmlns="http://www.w3.org/2000/svg">
    <!-- Bright luminous Sahel dusk amber-ochre sky for high 300px figure-ground contrast -->
    <rect width="243" height="16" fill="#9e442d" />
    <rect y="16" width="243" height="14" fill="#d98245" />
    <rect y="30" width="243" height="14" fill="#f0b86e" />
    <rect y="44" width="243" height="14" fill="#4f2612" />
    <!-- Distant warm terracotta Jebel Marra ridge -->
    <path d="M 0,44 L 46,34 L 98,40 L 154,32 L 204,39 L 243,35 L 243,44 Z" fill="#8f4624" />
    <!-- Crisp dark rising smoke plumes against bright amber sky -->
    <ellipse cx="56" cy="21" rx="16" ry="8" fill="#3a231c" opacity="0.78" />
    <ellipse cx="72" cy="11" rx="20" ry="8" fill="#2c1914" opacity="0.68" />
    <ellipse cx="142" cy="22" rx="15" ry="7.5" fill="#3a231c" opacity="0.74" />
    <ellipse cx="156" cy="12" rx="18" ry="7.5" fill="#2c1914" opacity="0.62" />
    <!-- Crisp dark Darfur village tukuls popping cleanly off the golden horizon -->
    <g fill="#190d08">
      <rect x="16" y="36" width="18" height="12" /><polygon points="12,37 25,24 38,37" />
      <rect x="52" y="37" width="18" height="11" /><polygon points="48,38 61,26 74,38" />
      <rect x="94" y="35" width="20" height="13" /><polygon points="90,36 104,23 118,36" />
      <rect x="136" y="37" width="18" height="11" /><polygon points="132,38 145,26 158,38" />
      <rect x="186" y="36" width="20" height="12" /><polygon points="182,37 196,24 210,37" />
    </g>
    <!-- Vivid orange-yellow flame highlights -->
    <polygon points="43,45 50,28 57,45" fill="#ea580c" />
    <polygon points="46,45 50,33 54,45" fill="#fef08a" />
    <polygon points="127,45 134,30 141,45" fill="#ea580c" />
    <polygon points="130,45 134,35 138,45" fill="#fef08a" />
    ${cornerPill({ x: 162, y: 6, w: 75, h: 18, bg: '#9e1b18', fg: '#ffffff', stroke: '#fef08a', text: '14+ KILLED', size: 9.6 })}
  </svg>`;
}

// SECONDARY 9: Full-bleed Marc Márquez Valencia GP Retirement
function renderMarquezRetirement() {
  return `<svg viewBox="0 0 243 58" xmlns="http://www.w3.org/2000/svg">
    <!-- MotoGP racing red + carbon asphalt track -->
    <rect width="243" height="38" fill="#b91c1c" />
    <rect y="38" width="243" height="20" fill="#1f242e" />
    <!-- Red/white Valencia circuit curbing -->
    <g>
      <rect x="0" y="35" width="22" height="4" fill="#ffffff" /><rect x="22" y="35" width="22" height="4" fill="#dc2626" />
      <rect x="44" y="35" width="22" height="4" fill="#ffffff" /><rect x="66" y="35" width="22" height="4" fill="#dc2626" />
      <rect x="88" y="35" width="22" height="4" fill="#ffffff" /><rect x="110" y="35" width="22" height="4" fill="#dc2626" />
      <rect x="132" y="35" width="22" height="4" fill="#ffffff" /><rect x="154" y="35" width="22" height="4" fill="#dc2626" />
      <rect x="176" y="35" width="22" height="4" fill="#ffffff" /><rect x="198" y="35" width="22" height="4" fill="#dc2626" />
      <rect x="220" y="35" width="23" height="4" fill="#ffffff" />
    </g>
    <!-- Bold checkered finish flag wave left -->
    <g fill="#ffffff">
      <rect x="6" y="4" width="10" height="10" /><rect x="26" y="4" width="10" height="10" />
      <rect x="16" y="14" width="10" height="10" /><rect x="36" y="14" width="10" height="10" />
      <rect x="6" y="24" width="10" height="10" /><rect x="26" y="24" width="10" height="10" />
    </g>
    <g fill="#111827">
      <rect x="16" y="4" width="10" height="10" /><rect x="36" y="4" width="10" height="10" />
      <rect x="6" y="14" width="10" height="10" /><rect x="26" y="14" width="10" height="10" />
      <rect x="16" y="24" width="10" height="10" /><rect x="36" y="24" width="10" height="10" />
    </g>
    <!-- Iconic #93 racing helmet centerpiece -->
    <path d="M 74,47 C 72,24 85,10 107,10 C 127,10 137,22 137,37 L 132,49 L 78,49 Z" fill="#111827" stroke="#ffffff" stroke-width="1.8" />
    <path d="M 103,20 L 135,23 L 132,34 L 101,34 Z" fill="#38bdf8" />
    <text x="90" y="42" font-family="'Noto Sans Display', sans-serif" font-size="14" font-weight="900" fill="#facc15">93</text>
    <!-- Speed streak lines right -->
    <line x1="146" y1="22" x2="224" y2="22" stroke="#fca5a5" stroke-width="2" />
    <line x1="146" y1="29" x2="206" y2="29" stroke="#fde047" stroke-width="1.8" />
    ${cornerPill({ x: 158, y: 6, w: 79, h: 17, bg: '#111827', fg: '#facc15', text: '10× CHAMP', size: 9.2 })}
    ${cornerPill({ x: 158, y: 40, w: 79, h: 14, bg: '#ffffff', fg: '#991b1b', text: 'RETIRES 2026', size: 7.6 })}
  </svg>`;
}

// SECONDARY 10: Full-bleed Ilia Malinin 114.81 Tokyo NHK Trophy World Record
function renderMalininWorldRecord() {
  return `<svg viewBox="0 0 243 58" xmlns="http://www.w3.org/2000/svg">
    <!-- Deep arena navy + glacial ice sheet -->
    <rect width="243" height="36" fill="#0d2647" />
    <rect y="36" width="243" height="22" fill="#d8f0fc" />
    <!-- Arena spotlight cones -->
    <polygon points="40,0 82,0 116,58 10,58" fill="#7dd3fc" opacity="0.22" />
    <polygon points="122,0 162,0 198,58 98,58" fill="#bae6fd" opacity="0.16" />
    <!-- Sweeping gold world-record ice arc across full width -->
    <path d="M 12,50 Q 98,35 232,49" fill="none" stroke="#f4c236" stroke-width="3" />
    <path d="M 28,54 Q 112,42 222,53" fill="none" stroke="#38bdf8" stroke-width="1.5" />
    <!-- Dynamic airborne quad-jump skater silhouette center -->
    <g fill="#ffffff" stroke="#0d2647" stroke-width="1">
      <circle cx="92" cy="12" r="4.8" />
      <path d="M 89,17 L 99,17 L 103,32 L 96,33 L 92,45 L 85,43 L 88,30 L 75,25 L 77,20 Z" />
      <path d="M 98,20 L 116,13 L 118,18 L 100,25 Z" />
      <path d="M 98,31 L 115,39 L 111,43 L 94,35 Z" />
    </g>
    <!-- Gold stars -->
    <polygon points="136,12 138,17 144,17 139,20 141,25 136,22 131,25 133,20 128,17 134,17" fill="#fde047" />
    ${cornerPill({ x: 162, y: 6, w: 75, h: 19, bg: '#f4c236', fg: '#0d2647', text: '114.81 WR', size: 10.4 })}
    ${cornerPill({ x: 8, y: 6, w: 62, h: 15, bg: '#155e75', fg: '#ffffff', text: 'NHK TROPHY', size: 7.4 })}
  </svg>`;
}

// SECONDARY 11: Full-bleed North Melbourne AFLW 44-18 Rainy Grand Final Three-Peat
function renderAflwThreePeat() {
  return `<svg viewBox="0 0 243 58" xmlns="http://www.w3.org/2000/svg">
    <!-- Bright twilight Melbourne stadium sky + vivid Ikon Park turf -->
    <rect width="243" height="32" fill="#235789" />
    <rect y="32" width="243" height="26" fill="#187e45" />
    <!-- Bright stadium floodlight beams sweeping across wet pitch -->
    <polygon points="18,4 36,4 88,58 0,58" fill="#fef9c3" opacity="0.22" />
    <polygon points="136,4 156,4 196,58 92,58" fill="#fef9c3" opacity="0.20" />
    <!-- Stadium roof & glowing floodlight towers -->
    <rect x="0" y="26" width="243" height="6" fill="#102c4d" />
    <rect x="15" y="2" width="22" height="5" rx="1" fill="#fef08a" />
    <rect x="135" y="2" width="22" height="5" rx="1" fill="#fef08a" />
    <!-- Crisp bold diagonal rain streaks unmistakably visible at 300px -->
    <g stroke="#e0f2fe" stroke-width="1.4" stroke-linecap="round" opacity="0.78">
      <line x1="16" y1="9" x2="6" y2="30" /><line x1="56" y1="6" x2="46" y2="27" />
      <line x1="86" y1="8" x2="76" y2="29" /><line x1="112" y1="5" x2="102" y2="25" />
      <line x1="164" y1="10" x2="154" y2="31" /><line x1="210" y1="24" x2="201" y2="42" />
      <line x1="34" y1="30" x2="25" y2="50" /><line x1="152" y1="32" x2="143" y2="52" />
    </g>
    <!-- 4 bright white AFL goal posts on left-center -->
    <g stroke="#ffffff" stroke-width="2.5" stroke-linecap="round">
      <line x1="26" y1="18" x2="26" y2="49" /><line x1="38" y1="8" x2="38" y2="49" />
      <line x1="56" y1="8" x2="56" y2="49" /><line x1="68" y1="18" x2="68" y2="49" />
    </g>
    <!-- North Melbourne royal blue/white stripes banner + gleaming gold 3-peat trophy -->
    <rect x="90" y="34" width="56" height="24" fill="#1d4ed8" />
    <rect x="99" y="34" width="8" height="24" fill="#ffffff" />
    <rect x="117" y="34" width="8" height="24" fill="#ffffff" />
    <rect x="135" y="34" width="8" height="24" fill="#ffffff" />
    <path d="M 104,11 L 132,11 L 128,31 C 127,36 120,39 118,39 C 116,39 109,36 108,31 Z" fill="#facc15" stroke="#78350f" stroke-width="1.4" />
    <rect x="115" y="39" width="6" height="8" fill="#facc15" />
    <rect x="106" y="47" width="24" height="5" rx="1" fill="#fef08a" />
    <text x="118" y="24.5" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans Display', sans-serif" font-size="12.5" font-weight="900" fill="#0d1c33">3×</text>
    ${cornerPill({ x: 164, y: 6, w: 73, h: 19, bg: '#102038', fg: '#ffffff', text: '44 – 18', size: 11.4 })}
    ${cornerPill({ x: 164, y: 38, w: 73, h: 15, bg: '#facc15', fg: '#102038', text: 'AFLW 3-PEAT', size: 8.0 })}
  </svg>`;
}

const ART_RENDERERS = {
  'nz-parliament': renderNzParliament,
  'wall-street-rally': renderWallStreetRally,
  'hormuz-oman': renderHormuzOman,
  'usaf-cloud-breach': renderUsafCloudBreach,
  'sap-ai-cuts': renderSapAiCuts,
  'tokyo-cpi-nikkei': renderTokyoCpiNikkei,
  'argentina-central-bank': renderArgentinaCentralBank,
  'darfur-raids': renderDarfurRaids,
  'marquez-retirement': renderMarquezRetirement,
  'malinin-world-record': renderMalininWorldRecord,
  'aflw-three-peat': renderAflwThreePeat,
};

export function renderPosterIllustration(artKey, opts) {
  const fn = ART_RENDERERS[artKey];
  if (!fn) {
    throw new Error(`Unknown poster illustration key: "${artKey}"`);
  }
  return fn(opts);
}
