// Bright sunlit flat-editorial screenprint SVG illustrations for Friday 27 November 2026 (v2 Pass 2).
// High-contrast iconic silhouettes + oversized 2-3 word callout banners engineered to read cleanly at 300px.

function esc(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function bottomBanner({ width, height, barH = 23, bg = '#facc15', fg = '#0f172a', text, size = 13.0 }) {
  const y = height - barH;
  return `
    <g>
      <rect x="0" y="${y}" width="${width}" height="${barH}" fill="${bg}" />
      <line x1="0" y1="${y}" x2="${width}" y2="${y}" stroke="#0f172a" stroke-width="1.2" stroke-opacity="0.28" />
      <text x="${width / 2}" y="${y + barH / 2 + 0.6}" text-anchor="middle" dominant-baseline="central"
            font-family="'Noto Sans Display', 'Noto Sans', sans-serif" font-size="${size}" font-weight="900"
            fill="${fg}" letter-spacing="0.4">${esc(text)}</text>
    </g>`;
}

// HERO 1: Bright sunlit Wellington Beehive + bold 130-seat Parliament Hemicycle
function renderNzParliament({ bannerText }) {
  const seats = [];
  const rows = [
    { r: 21, count: 16 },
    { r: 29, count: 22 },
    { r: 37, count: 28 },
    { r: 45, count: 32 },
    { r: 53, count: 32 },
  ];
  for (const row of rows) {
    for (let i = 0; i < row.count; i += 1) {
      const frac = i / (row.count - 1);
      const angle = Math.PI - frac * Math.PI;
      const cx = 198 + Math.cos(angle) * row.r;
      const cy = 67 - Math.sin(angle) * row.r;
      let fill = '#dc2626'; // 58 Opposition
      if (frac > 0.445 && frac <= 0.505) fill = '#eab308'; // 7 Opportunity Party
      else if (frac > 0.505) fill = '#1d4ed8'; // 65 Coalition
      seats.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.7" fill="${fill}" />`);
    }
  }

  return `<svg viewBox="0 0 326 108" xmlns="http://www.w3.org/2000/svg">
    <rect width="326" height="85" fill="#dbeafe" />
    <rect y="50" width="326" height="35" fill="#eff6ff" />
    <path d="M 0,72 L 46,54 L 106,64 L 154,58 L 326,66 L 326,85 L 0,85 Z" fill="#bfd7ea" />
    <!-- Iconic Wellington Beehive silhouette -->
    <g fill="#f6f1e4" stroke="#1e3a5f" stroke-width="1.4">
      <rect x="16" y="66" width="66" height="19" fill="#334e68" />
      <polygon points="20,66 78,66 73,54 25,54" />
      <polygon points="25,54 73,54 68,42 30,42" />
      <polygon points="30,42 68,42 63,31 35,31" />
      <polygon points="35,31 63,31 58,21 40,21" />
      <polygon points="41,21 57,21 53,13 45,13" fill="#486581" />
    </g>
    <g stroke="#1e3a5f" stroke-width="1.8">
      <line x1="23" y1="60" x2="75" y2="60" /><line x1="28" y1="48" x2="70" y2="48" />
      <line x1="33" y1="36" x2="65" y2="36" /><line x1="38" y1="26" x2="60" y2="26" />
    </g>
    <!-- Crisp white hemicycle backing plate -->
    <path d="M 135,70 A 63,63 0 0 1 261,70 Z" fill="#ffffff" fill-opacity="0.82" />
    ${seats.join('')}
    <!-- 66-seat majority threshold vertical rule -->
    <line x1="198" y1="6" x2="198" y2="70" stroke="#0f172a" stroke-width="2" stroke-dasharray="3.5,2.5" />
    <rect x="256" y="7" width="63" height="16" rx="2.5" fill="#0f172a" />
    <text x="287.5" y="15.5" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans', sans-serif" font-size="8.6" font-weight="900" fill="#facc15">66 NEEDED</text>
    <!-- Clean elevated seat breakdown pill above banner -->
    <rect x="118" y="70" width="160" height="13" rx="2" fill="#0f172a" />
    <text x="198" y="77" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans', sans-serif" font-size="8.8" font-weight="900" fill="#ffffff">
      <tspan fill="#fca5a5">58 OPP</tspan> · <tspan fill="#fde047">7 TOP</tspan> · <tspan fill="#93c5fd">65 GOV</tspan>
    </text>
    ${bottomBanner({ width: 326, height: 108, barH: 23, bg: '#facc15', fg: '#0f172a', text: bannerText, size: 13.0 })}
  </svg>`;
}

// HERO 2: Crisp architectural Wall Street NYSE + candlestick grid + soaring emerald rally curve
function renderWallStreetRally({ bannerText }) {
  return `<svg viewBox="0 0 326 108" xmlns="http://www.w3.org/2000/svg">
    <rect width="326" height="85" fill="#eef6f1" />
    <rect y="56" width="326" height="29" fill="#dcfce7" />
    <!-- Subtle trading chart grid -->
    <g stroke="#b7e4c7" stroke-width="0.9">
      <line x1="112" y1="18" x2="320" y2="18" /><line x1="112" y1="38" x2="320" y2="38" />
      <line x1="112" y1="58" x2="320" y2="58" /><line x1="160" y1="6" x2="160" y2="85" />
      <line x1="215" y1="6" x2="215" y2="85" /><line x1="270" y1="6" x2="270" y2="85" />
    </g>
    <!-- Subtle rising market candlesticks behind curve -->
    <g fill="#86efac" stroke="#15803d" stroke-width="1">
      <rect x="134" y="59" width="7" height="15" /><rect x="164" y="51" width="7" height="16" />
      <rect x="194" y="42" width="7" height="18" /><rect x="224" y="33" width="7" height="19" />
      <rect x="254" y="22" width="7" height="20" /><rect x="284" y="14" width="7" height="22" />
    </g>
    <!-- High-contrast dark-slate architectural NYSE facade (pops at 300px!) -->
    <g stroke="#0f172a" stroke-width="1.4">
      <polygon points="8,33 58,9 108,33" fill="#cbd5e1" />
      <rect x="10" y="33" width="96" height="7" fill="#94a3b8" />
      <rect x="14" y="40" width="88" height="39" fill="#334155" />
      <rect x="18" y="40" width="9" height="39" fill="#e2e8f0" /><rect x="35" y="40" width="9" height="39" fill="#e2e8f0" />
      <rect x="53" y="40" width="9" height="39" fill="#e2e8f0" /><rect x="71" y="40" width="9" height="39" fill="#e2e8f0" />
      <rect x="88" y="40" width="9" height="39" fill="#e2e8f0" />
      <rect x="6" y="79" width="104" height="6" fill="#1e293b" />
    </g>
    <text x="58" y="28" text-anchor="middle" font-family="'Noto Sans Display', sans-serif" font-size="10.2" font-weight="900" fill="#0f172a">NYSE</text>
    <!-- Bold vivid emerald rally area + thick curve -->
    <polygon points="110,80 144,68 176,58 206,45 240,32 276,18 310,10 310,85 110,85" fill="#16a34a" fill-opacity="0.22" />
    <polyline points="110,80 144,68 176,58 206,45 240,32 276,18 310,10" fill="none" stroke="#15803d" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round" />
    <polygon points="296,8 316,7 309,25" fill="#15803d" />
    <!-- Clean integrated S&P close pill -->
    <rect x="122" y="9" width="104" height="19" rx="3" fill="#0f172a" />
    <text x="174" y="19" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans Display', sans-serif" font-size="10.8" font-weight="900" fill="#86efac">7,297.49 CLOSE</text>
    ${bottomBanner({ width: 326, height: 108, barH: 23, bg: '#15803d', fg: '#ffffff', text: bannerText, size: 13.0 })}
  </svg>`;
}

// HERO 3: Bright sunlit Strait of Hormuz / Gulf of Oman with crisp dark coastal labels & heavy ship silhouette
function renderHormuzOman({ bannerText }) {
  return `<svg viewBox="0 0 326 108" xmlns="http://www.w3.org/2000/svg">
    <rect width="326" height="42" fill="#fef3c7" />
    <rect y="28" width="326" height="18" fill="#fde68a" />
    <rect y="46" width="326" height="39" fill="#7dd3fc" />
    <rect y="66" width="326" height="19" fill="#38bdf8" />
    <!-- Bright sandy Iranian & Omani headlands with crisp dark charcoal labels -->
    <path d="M 0,50 L 38,31 L 78,40 L 102,50 Z" fill="#e5b984" stroke="#78350f" stroke-width="1.2" />
    <path d="M 244,50 L 278,30 L 310,37 L 326,31 L 326,50 Z" fill="#dfa972" stroke="#78350f" stroke-width="1.2" />
    <text x="14" y="48.2" font-family="'Noto Sans', sans-serif" font-size="8.6" font-weight="900" fill="#1c1917">IRAN</text>
    <text x="280" y="48.2" font-family="'Noto Sans', sans-serif" font-size="8.6" font-weight="900" fill="#1c1917">OMAN</text>
    <!-- Crimson radar target rings -->
    <circle cx="158" cy="52" r="33" fill="none" stroke="#b91c1c" stroke-width="1.4" stroke-dasharray="4,3" />
    <circle cx="158" cy="52" r="20" fill="none" stroke="#dc2626" stroke-width="1.5" />
    <!-- Dark smoke plume & orange stern fire -->
    <ellipse cx="110" cy="27" rx="19" ry="10.5" fill="#334155" />
    <ellipse cx="128" cy="16" rx="23" ry="10.5" fill="#475569" opacity="0.9" />
    <ellipse cx="150" cy="8" rx="18" ry="7.5" fill="#64748b" opacity="0.78" />
    <polygon points="96,51 107,30 118,46 111,53" fill="#ea580c" />
    <polygon points="101,51 107,36 113,49" fill="#facc15" />
    <!-- Heavy bold Pacific Archer silhouette (unmistakable at 300px!) -->
    <polygon points="86,53 230,53 238,71 94,71" fill="#0f172a" />
    <rect x="93" y="64" width="138" height="7" fill="#dc2626" />
    <rect x="102" y="36" width="28" height="17" fill="#ffffff" stroke="#0f172a" stroke-width="1.6" />
    <rect x="107" y="40" width="18" height="5" fill="#0f172a" />
    <rect x="139" y="45" width="23" height="8" fill="#475569" stroke="#0f172a" stroke-width="0.9" />
    <rect x="166" y="45" width="23" height="8" fill="#334155" stroke="#0f172a" stroke-width="0.9" />
    <rect x="193" y="45" width="23" height="8" fill="#475569" stroke="#0f172a" stroke-width="0.9" />
    <!-- Distant naval patrol vessel -->
    <polygon points="250,64 296,64 300,71 252,71" fill="#1e293b" />
    <rect x="264" y="57" width="15" height="7" fill="#475569" />
    <!-- Sea wave highlights -->
    <path d="M 10,78 Q 42,74 74,78 T 138,78 T 202,78 T 266,78 T 320,78" fill="none" stroke="#ffffff" stroke-width="1.8" opacity="0.75" />
    <rect x="216" y="6" width="102" height="16" rx="2.5" fill="#991b1b" />
    <text x="267" y="14.5" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans', sans-serif" font-size="8.4" font-weight="900" fill="#fef08a">CLAIM UNVERIFIED</text>
    ${bottomBanner({ width: 326, height: 108, barH: 23, bg: '#b91c1c', fg: '#ffffff', text: bannerText, size: 12.8 })}
  </svg>`;
}

// SECONDARY 4: Bright USAF Cloud One Cyber Breach (Cloud + Lightning + Breached Server Shield)
function renderUsafCloudBreach({ bannerText }) {
  return `<svg viewBox="0 0 243 60" xmlns="http://www.w3.org/2000/svg">
    <rect width="243" height="40" fill="#dbeafe" />
    <g stroke="#bfdbfe" stroke-width="0.9">
      <line x1="0" y1="14" x2="243" y2="14" /><line x1="0" y1="28" x2="243" y2="28" />
      <line x1="60" y1="0" x2="60" y2="40" /><line x1="120" y1="0" x2="120" y2="40" /><line x1="180" y1="0" x2="180" y2="40" />
    </g>
    <!-- Crisp white military cloud with USAF roundel -->
    <path d="M 38,37 C 24,37 18,30 21,23 C 24,17 30,15 37,16 C 42,6 56,3 70,6 C 80,8 86,14 88,18 C 98,18 105,24 103,31 C 101,35 95,37 88,37 Z"
          fill="#ffffff" stroke="#1e3a8a" stroke-width="2.1" />
    <rect x="36" y="21" width="52" height="8" rx="1.5" fill="#1d4ed8" />
    <circle cx="62" cy="25" r="7.5" fill="#1d4ed8" stroke="#ffffff" stroke-width="1.4" />
    <polygon points="62,19 63.8,23.2 68.3,23.2 64.6,25.8 66,30.1 62,27.5 58,30.1 59.4,25.8 55.7,23.2 60.2,23.2" fill="#ffffff" />
    <!-- Vivid crimson breach lightning bolt -->
    <polygon points="128,2 106,20 120,20 100,39 142,16 126,16 144,2" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.2" />
    <!-- Recognizable dark navy server rack + cracked security shield right -->
    <g>
      <rect x="158" y="6" width="32" height="31" rx="2.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.3" />
      <rect x="163" y="10" width="22" height="4" rx="1" fill="#60a5fa" />
      <rect x="163" y="18" width="22" height="4" rx="1" fill="#ef4444" />
      <rect x="163" y="26" width="22" height="4" rx="1" fill="#60a5fa" />
      <path d="M 212,6 L 228,11 L 226,26 C 225,31 218,35 212,37 C 206,35 199,31 198,26 L 196,11 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="1.4" />
      <path d="M 206,15 L 218,27 M 218,15 L 206,27" stroke="#facc15" stroke-width="2.8" stroke-linecap="round" />
    </g>
    ${bottomBanner({ width: 243, height: 60, barH: 20, bg: '#b91c1c', fg: '#ffffff', text: bannerText, size: 12.6 })}
  </svg>`;
}

// SECONDARY 5: Bright SAP Glass Campus + AI Pivot Restructuring
function renderSapAiCuts({ bannerText }) {
  return `<svg viewBox="0 0 243 60" xmlns="http://www.w3.org/2000/svg">
    <rect width="243" height="40" fill="#eef4fb" />
    <g fill="#1d4e89" stroke="#0f294a" stroke-width="1.2">
      <rect x="14" y="6" width="42" height="34" />
      <rect x="60" y="14" width="30" height="26" />
    </g>
    <g fill="#bae6fd">
      <rect x="20" y="12" width="8" height="4.5" /><rect x="31" y="12" width="8" height="4.5" /><rect x="42" y="12" width="8" height="4.5" />
      <rect x="20" y="20" width="8" height="4.5" /><rect x="31" y="20" width="8" height="4.5" /><rect x="42" y="20" width="8" height="4.5" />
      <rect x="20" y="28" width="8" height="4.5" /><rect x="31" y="28" width="8" height="4.5" /><rect x="42" y="28" width="8" height="4.5" />
      <rect x="65" y="19" width="8" height="4.5" /><rect x="77" y="19" width="8" height="4.5" />
      <rect x="65" y="27" width="8" height="4.5" /><rect x="77" y="27" width="8" height="4.5" />
    </g>
    <line x1="94" y1="22" x2="119" y2="22" stroke="#b45309" stroke-width="3.2" />
    <polygon points="116,15 128,22 116,29" fill="#b45309" />
    <rect x="132" y="5" width="38" height="31" rx="5" fill="#0f172a" stroke="#eab308" stroke-width="2" />
    <text x="151" y="21" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans Display', sans-serif" font-size="16" font-weight="900" fill="#facc15">AI</text>
    <rect x="184" y="10" width="13" height="30" fill="#2563eb" />
    <rect x="201" y="18" width="13" height="22" fill="#60a5fa" />
    <rect x="218" y="27" width="13" height="13" fill="#dc2626" />
    ${bottomBanner({ width: 243, height: 60, barH: 20, bg: '#1b4978', fg: '#ffffff', text: bannerText, size: 12.6 })}
  </svg>`;
}

// SECONDARY 6: Bright Shanghai Pudong Skyline + Soaring China CSI 300 +4.2% Chart
function renderChinaStocksSurge({ bannerText }) {
  return `<svg viewBox="0 0 243 60" xmlns="http://www.w3.org/2000/svg">
    <rect width="243" height="40" fill="#fef5e7" />
    <g fill="#334155">
      <rect x="14" y="20" width="14" height="20" />
      <rect x="32" y="14" width="16" height="26" />
      <rect x="74" y="16" width="16" height="24" />
      <rect x="57" y="3" width="3" height="37" fill="#b91c1c" />
      <circle cx="58.5" cy="12" r="4.5" fill="#dc2626" />
      <circle cx="58.5" cy="25" r="6" fill="#dc2626" />
      <polygon points="50,40 58.5,29 67,40" fill="#991b1b" />
    </g>
    <polygon points="100,38 128,34 152,28 178,18 206,10 230,5 230,40 100,40" fill="#dc2626" fill-opacity="0.24" />
    <polyline points="100,38 128,34 152,28 178,18 206,10 230,5" fill="none" stroke="#b91c1c" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" />
    <polygon points="218,4 236,3 229,17" fill="#b91c1c" />
    <rect x="104" y="5" width="58" height="15" rx="2.5" fill="#0f172a" />
    <text x="133" y="13" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans Display', sans-serif" font-size="9.6" font-weight="900" fill="#facc15">4,063</text>
    ${bottomBanner({ width: 243, height: 60, barH: 20, bg: '#facc15', fg: '#0f172a', text: bannerText, size: 12.6 })}
  </svg>`;
}

// SECONDARY 7: Bright Buenos Aires Congress + Oversized Crossed-Out Banknote (141-0)
function renderArgentinaCentralBank({ bannerText }) {
  return `<svg viewBox="0 0 243 60" xmlns="http://www.w3.org/2000/svg">
    <rect width="243" height="14" fill="#60b5e8" />
    <rect y="14" width="243" height="13" fill="#ffffff" />
    <rect y="27" width="243" height="13" fill="#60b5e8" />
    <!-- Buenos Aires Congress dome (left) -->
    <g fill="#1e3a5f" stroke="#0f172a" stroke-width="1.1">
      <rect x="14" y="23" width="70" height="17" />
      <path d="M 30,23 C 30,8 68,8 68,23 Z" fill="#1f6f68" />
      <rect x="47" y="4" width="4" height="6" fill="#eab308" />
      <rect x="22" y="27" width="6" height="13" fill="#e2e8f0" />
      <rect x="35" y="27" width="6" height="13" fill="#e2e8f0" />
      <rect x="47" y="27" width="6" height="13" fill="#e2e8f0" />
      <rect x="59" y="27" width="6" height="13" fill="#e2e8f0" />
      <rect x="72" y="27" width="6" height="13" fill="#e2e8f0" />
    </g>
    <!-- Giant high-contrast crossed-out banknote right (pops at 300px!) -->
    <rect x="106" y="5" width="114" height="31" rx="3.5" fill="#bbf7d0" stroke="#14532d" stroke-width="2.2" />
    <circle cx="163" cy="20.5" r="10.5" fill="#4ade80" />
    <text x="163" y="21" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans Display', sans-serif" font-size="16" font-weight="900" fill="#052e16">$</text>
    <circle cx="163" cy="20.5" r="17.5" fill="none" stroke="#dc2626" stroke-width="4.6" />
    <line x1="150" y1="7.5" x2="176" y2="33.5" stroke="#dc2626" stroke-width="4.6" />
    ${bottomBanner({ width: 243, height: 60, barH: 20, bg: '#b84c27', fg: '#ffffff', text: bannerText, size: 12.6 })}
  </svg>`;
}

// SECONDARY 8: Bright Sahel Amber-Gold Sky + Crisp Dark Darfur Village Silhouettes
function renderDarfurRaids({ bannerText }) {
  return `<svg viewBox="0 0 243 60" xmlns="http://www.w3.org/2000/svg">
    <rect width="243" height="15" fill="#fde6c4" />
    <rect y="15" width="243" height="14" fill="#f6c484" />
    <rect y="29" width="243" height="11" fill="#d97736" />
    <path d="M 0,33 L 52,23 L 106,30 L 160,21 L 210,28 L 243,24 L 243,40 L 0,40 Z" fill="#b4532a" />
    <ellipse cx="64" cy="15" rx="18" ry="7" fill="#3f2720" opacity="0.82" />
    <ellipse cx="82" cy="7" rx="22" ry="7" fill="#2b1813" opacity="0.72" />
    <ellipse cx="168" cy="16" rx="17" ry="6.5" fill="#3f2720" opacity="0.78" />
    <ellipse cx="184" cy="8" rx="20" ry="6.5" fill="#2b1813" opacity="0.68" />
    <g fill="#1c0d07">
      <rect x="20" y="28" width="20" height="12" /><polygon points="15,29 30,17 45,29" />
      <rect x="64" y="29" width="20" height="11" /><polygon points="59,30 74,18 89,30" />
      <rect x="112" y="27" width="22" height="13" /><polygon points="107,28 123,16 139,28" />
      <rect x="164" y="29" width="20" height="11" /><polygon points="159,30 174,18 189,30" />
      <rect x="204" y="28" width="20" height="12" /><polygon points="199,29 214,17 229,29" />
    </g>
    <polygon points="50,38 58,21 66,38" fill="#ea580c" />
    <polygon points="54,38 58,27 62,38" fill="#fef08a" />
    <polygon points="148,38 156,22 164,38" fill="#ea580c" />
    <polygon points="152,38 156,28 160,38" fill="#fef08a" />
    ${bottomBanner({ width: 243, height: 60, barH: 20, bg: '#991b1b', fg: '#ffffff', text: bannerText, size: 12.6 })}
  </svg>`;
}

// SECONDARY 9: Bright Japanese Editorial Poster — Rising Sun + Tokyo Tower + Nikkei Bars
function renderTokyoCpiNikkei({ bannerText }) {
  return `<svg viewBox="0 0 243 60" xmlns="http://www.w3.org/2000/svg">
    <rect width="243" height="40" fill="#faf4ea" />
    <circle cx="72" cy="21" r="18" fill="#dc2626" />
    <g fill="#1e293b">
      <rect x="12" y="23" width="16" height="17" /><rect x="32" y="17" width="15" height="23" />
      <rect x="96" y="21" width="16" height="19" /><rect x="116" y="15" width="18" height="25" />
    </g>
    <g stroke="#ffffff" stroke-width="2" fill="none">
      <path d="M 56,39 L 68,18 L 72,4 L 76,18 L 88,39" />
      <line x1="62" y1="28" x2="82" y2="28" /><line x1="66" y1="18" x2="78" y2="18" />
    </g>
    <rect x="150" y="26" width="16" height="14" fill="#10b981" />
    <rect x="172" y="18" width="16" height="22" fill="#059669" />
    <rect x="194" y="8" width="16" height="32" fill="#047857" />
    <path d="M 148,23 L 222,5" stroke="#b45309" stroke-width="3.2" stroke-linecap="round" />
    <polygon points="211,3 228,3 222,15" fill="#b45309" />
    ${bottomBanner({ width: 243, height: 60, barH: 20, bg: '#156a72', fg: '#ffffff', text: bannerText, size: 12.6 })}
  </svg>`;
}

// SECONDARY 10: Bright Valencia GP Racing Poster — Checkered Flag + #93 Helmet + Bold Black-on-Gold Banner
function renderMarquezRetirement({ bannerText }) {
  return `<svg viewBox="0 0 243 60" xmlns="http://www.w3.org/2000/svg">
    <rect width="243" height="29" fill="#fee2e2" />
    <rect y="29" width="243" height="11" fill="#334155" />
    <g>
      <rect x="0" y="27" width="22" height="4" fill="#ffffff" /><rect x="22" y="27" width="22" height="4" fill="#dc2626" />
      <rect x="44" y="27" width="22" height="4" fill="#ffffff" /><rect x="66" y="27" width="22" height="4" fill="#dc2626" />
      <rect x="88" y="27" width="22" height="4" fill="#ffffff" /><rect x="110" y="27" width="22" height="4" fill="#dc2626" />
      <rect x="132" y="27" width="22" height="4" fill="#ffffff" /><rect x="154" y="27" width="22" height="4" fill="#dc2626" />
      <rect x="176" y="27" width="22" height="4" fill="#ffffff" /><rect x="198" y="27" width="22" height="4" fill="#dc2626" />
      <rect x="220" y="27" width="23" height="4" fill="#ffffff" />
    </g>
    <g fill="#ffffff">
      <rect x="10" y="3" width="9" height="7.5" /><rect x="28" y="3" width="9" height="7.5" />
      <rect x="19" y="10.5" width="9" height="7.5" /><rect x="37" y="10.5" width="9" height="7.5" />
      <rect x="10" y="18" width="9" height="7.5" /><rect x="28" y="18" width="9" height="7.5" />
    </g>
    <g fill="#0f172a">
      <rect x="19" y="3" width="9" height="7.5" /><rect x="37" y="3" width="9" height="7.5" />
      <rect x="10" y="10.5" width="9" height="7.5" /><rect x="28" y="10.5" width="9" height="7.5" />
      <rect x="19" y="18" width="9" height="7.5" /><rect x="37" y="18" width="9" height="7.5" />
    </g>
    <path d="M 88,37 C 86,16 99,4 123,4 C 143,4 154,15 154,29 L 148,38 L 92,38 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2" />
    <path d="M 118,12 L 151,15 L 148,25 L 116,25 Z" fill="#0f172a" />
    <text x="97" y="34" font-family="'Noto Sans Display', sans-serif" font-size="13.5" font-weight="900" fill="#fef08a">93</text>
    <line x1="164" y1="11" x2="232" y2="11" stroke="#b91c1c" stroke-width="2.6" />
    <line x1="164" y1="19" x2="216" y2="19" stroke="#ea580c" stroke-width="2.2" />
    ${bottomBanner({ width: 243, height: 60, barH: 20, bg: '#facc15', fg: '#0f172a', text: bannerText, size: 12.6 })}
  </svg>`;
}

// SECONDARY 11: Bright Glacial Ice Arena — Ilia Malinin 114.81 World Record + Crisp White-on-Navy Banner
function renderMalininWorldRecord({ bannerText }) {
  return `<svg viewBox="0 0 243 60" xmlns="http://www.w3.org/2000/svg">
    <rect width="243" height="22" fill="#bae6fd" />
    <rect y="22" width="243" height="18" fill="#f0f9ff" />
    <polygon points="36,0 76,0 112,40 10,40" fill="#ffffff" opacity="0.55" />
    <polygon points="134,0 174,0 208,40 108,40" fill="#ffffff" opacity="0.45" />
    <path d="M 10,36 Q 108,21 234,35" fill="none" stroke="#eab308" stroke-width="3.4" />
    <path d="M 24,39 Q 116,28 224,38" fill="none" stroke="#0284c7" stroke-width="1.6" />
    <g fill="#0f172a">
      <circle cx="96" cy="7.5" r="4.3" />
      <path d="M 93,12 L 103,12 L 107,24 L 100,25 L 95,35 L 89,33 L 92,22 L 78,18 L 80,14 Z" />
      <path d="M 102,14 L 120,8 L 122,13 L 104,19 Z" />
      <path d="M 101,23 L 118,30 L 114,34 L 97,27 Z" />
    </g>
    <rect x="148" y="5" width="84" height="22" rx="3" fill="#0f172a" />
    <text x="190" y="16.5" text-anchor="middle" dominant-baseline="central" font-family="'Noto Sans Display', sans-serif" font-size="14" font-weight="900" fill="#facc15">114.81</text>
    <polygon points="134,10 136,15 142,15 137,18 139,23 134,20 129,23 131,18 126,15 132,15" fill="#eab308" />
    ${bottomBanner({ width: 243, height: 60, barH: 20, bg: '#0f172a', fg: '#ffffff', text: bannerText, size: 12.6 })}
  </svg>`;
}

const ART_RENDERERS = {
  'nz-parliament': renderNzParliament,
  'wall-street-rally': renderWallStreetRally,
  'hormuz-oman': renderHormuzOman,
  'usaf-cloud-breach': renderUsafCloudBreach,
  'sap-ai-cuts': renderSapAiCuts,
  'china-stocks-surge': renderChinaStocksSurge,
  'argentina-central-bank': renderArgentinaCentralBank,
  'darfur-raids': renderDarfurRaids,
  'tokyo-cpi-nikkei': renderTokyoCpiNikkei,
  'marquez-retirement': renderMarquezRetirement,
  'malinin-world-record': renderMalininWorldRecord,
};

export function renderPosterIllustration(artKey, opts) {
  const fn = ART_RENDERERS[artKey];
  if (!fn) {
    throw new Error(`Unknown poster illustration key: "${artKey}"`);
  }
  return fn(opts);
}
