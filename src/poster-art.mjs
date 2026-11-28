// Refined airy, light-paper editorial vector illustrations for Friday 27 November 2026 (v4 Pass 2).
// Upgraded all flagged Pass 1 scenes:
//   - Hero #3 (nz-parliament): Removed unreadable 8px bottom text; enlarged clean 130-seat hemicycle + Beehive silhouette.
//   - Card #6 (kenya-cult-verdict): Grounded flag on flagpole beside courthouse; rested gavel cleanly on judge's block.
//   - Card #7 (un-hunger-hotspots): Cracked dry earth, detailed clay bowl, wheat stalks & crisp UN alert globe.
//   - Card #9 (uk-dwp-cyber): Westminster tower + GOV.UK screen with crisp offline alert banner + security shield/padlock.
//   - Card #11 (malinin-world-record): Athletic figure skater in navy/gold costume mid-axel with silver blades & ice arcs.
//   - Card #12 (mexico-dea-protest): Diplomatic podium & red-sealed formal protest note between waving MX & US flags.
//   - Card #13 (wall-street-rally): Detailed NYSE portico + 6-bar rising green candlesticks with wicks + emerald trend arrow.

function esc(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function numCircle({ id, accent, hero = false }) {
  const r = hero ? 10 : 8.2;
  const cx = hero ? 15 : 12.5;
  const cy = hero ? 15 : 12.5;
  const fs = hero ? 11.5 : (id >= 10 ? 9.0 : 9.8);
  return `
    <g>
      <circle cx="${cx}" cy="${cy}" r="${r + 2.1}" fill="#ffffff" fill-opacity="0.98" />
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${accent}" />
      <text x="${cx}" y="${cy + 0.5}" text-anchor="middle" dominant-baseline="central"
            font-family="'Noto Sans', sans-serif" font-size="${fs}" font-weight="900" fill="#ffffff">${id}</text>
    </g>`;
}

function cornerTag({ width, height, text, bg = '#0f1d33', fg = '#ffffff', pos = 'tr', hero = false }) {
  const fs = hero ? 9.8 : 9.0;
  const charW = hero ? 6.2 : 5.75;
  const padX = hero ? 14 : 11;
  const pillH = hero ? 18 : 16;
  const pillW = Math.max(hero ? 60 : 46, Math.round(text.length * charW + padX));
  const margin = 4.5;
  const x = pos.endsWith('l') ? margin : width - pillW - margin;
  const y = pos.startsWith('t') ? margin : height - pillH - margin;
  return `
    <g>
      <rect x="${x}" y="${y}" width="${pillW}" height="${pillH}" rx="2.5" fill="${bg}" />
      <text x="${x + pillW / 2}" y="${y + pillH / 2 + 0.4}" text-anchor="middle" dominant-baseline="central"
            font-family="'Noto Sans', sans-serif" font-size="${fs}" font-weight="900"
            fill="${fg}" letter-spacing="0.2">${esc(text)}</text>
    </g>`;
}

// HERO 1 (WARM DAYLIGHT): Gulf of Oman — Sunlit Horizon, Teal Sea, Disabled Tanker & Patrol Jet
function renderHormuzOman({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 258 98" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="omanDaySky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f6d5b0" />
        <stop offset="62%" stop-color="#fae8cc" />
        <stop offset="100%" stop-color="#fef5e6" />
      </linearGradient>
      <linearGradient id="omanDaySea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#367494" />
        <stop offset="100%" stop-color="#1c4563" />
      </linearGradient>
    </defs>
    <rect width="258" height="60" fill="url(#omanDaySky)" />
    <rect y="60" width="258" height="38" fill="url(#omanDaySea)" />
    <path d="M 0,60 L 34,48 L 70,54 L 94,60 Z" fill="#d6a06e" opacity="0.6" />
    <path d="M 204,60 L 232,47 L 258,52 L 258,60 Z" fill="#cc9b6c" opacity="0.55" />
    <!-- Billowing stern smoke shifted cleanly right of badge #1 -->
    <ellipse cx="56" cy="33" rx="14" ry="8" fill="#52525b" opacity="0.72" />
    <ellipse cx="68" cy="21" rx="18" ry="8.5" fill="#71717a" opacity="0.58" />
    <ellipse cx="84" cy="11" rx="17" ry="6.5" fill="#a1a1aa" opacity="0.45" />
    <polygon points="44,53 53,33 62,53" fill="#ea580c" />
    <polygon points="48,53 53,40 58,53" fill="#fde047" />
    <!-- Patrol aircraft -->
    <polygon points="184,25 205,21 216,14 211,23 224,26 205,28 197,33 200,26" fill="#1e293b" />
    <!-- Pacific Archer hull -->
    <polygon points="30,51 204,51 194,71 38,71" fill="#1e293b" />
    <rect x="37" y="65" width="159" height="6" fill="#b91c1c" />
    <rect x="52" y="35" width="22" height="16" fill="#f8fafc" stroke="#334155" stroke-width="1" />
    <rect x="56" y="39" width="14" height="4" fill="#1e293b" />
    <rect x="82" y="40" width="24" height="11" fill="#c2410c" stroke="#1e293b" stroke-width="0.7" />
    <rect x="108" y="40" width="24" height="11" fill="#0f766e" stroke="#1e293b" stroke-width="0.7" />
    <rect x="134" y="40" width="24" height="11" fill="#b45309" stroke="#1e293b" stroke-width="0.7" />
    <rect x="160" y="40" width="24" height="11" fill="#1d4ed8" stroke="#1e293b" stroke-width="0.7" />
    <path d="M 10,80 Q 46,76 82,80 T 154,80 T 226,80" fill="none" stroke="#bae6fd" stroke-width="1.4" opacity="0.65" />
    <path d="M 28,89 Q 70,86 112,89 T 196,89" fill="none" stroke="#93c5fd" stroke-width="1" opacity="0.5" />
    ${numCircle({ id, accent, hero: true })}
    ${cornerTag({ width: 258, height: 98, text: tag, bg: '#b91c1c', fg: '#ffffff', pos: 'bl', hero: true })}
  </svg>`;
}

// HERO 2 (DARK MARKET SCREEN — 1 of ONLY 2 DARK PANELS): Shanghai CSI 300 +4.2% Surge
function renderChinaStocksSurge({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 258 98" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f2038" />
        <stop offset="100%" stop-color="#193354" />
      </linearGradient>
      <linearGradient id="shArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4ade80" stop-opacity="0.38" />
        <stop offset="100%" stop-color="#4ade80" stop-opacity="0.02" />
      </linearGradient>
    </defs>
    <rect width="258" height="98" fill="url(#shBg)" />
    <g stroke="#29486f" stroke-width="0.7">
      <line x1="0" y1="25" x2="258" y2="25" /><line x1="0" y1="50" x2="258" y2="50" /><line x1="0" y1="75" x2="258" y2="75" />
      <line x1="64" y1="0" x2="64" y2="98" /><line x1="128" y1="0" x2="128" y2="98" /><line x1="192" y1="0" x2="192" y2="98" />
    </g>
    <g fill="#234168" opacity="0.8">
      <rect x="24" y="40" width="16" height="58" /><rect x="46" y="32" width="14" height="66" />
      <rect x="14" y="26" width="2.5" height="72" /><circle cx="15.2" cy="44" r="4.5" /><circle cx="15.2" cy="62" r="6" />
    </g>
    <g>
      <rect x="30" y="73" width="8" height="10" fill="#ef4444" /><rect x="48" y="71" width="8" height="9" fill="#4ade80" />
      <rect x="66" y="67" width="8" height="11" fill="#4ade80" /><rect x="84" y="69" width="8" height="8" fill="#ef4444" />
      <rect x="102" y="62" width="8" height="14" fill="#4ade80" /><rect x="120" y="58" width="8" height="14" fill="#4ade80" />
      <rect x="138" y="52" width="8" height="16" fill="#4ade80" /><rect x="156" y="46" width="8" height="16" fill="#4ade80" />
      <rect x="174" y="37" width="8" height="19" fill="#4ade80" /><rect x="192" y="29" width="8" height="22" fill="#4ade80" />
      <rect x="210" y="20" width="8" height="24" fill="#4ade80" />
    </g>
    <polygon points="18,79 64,71 114,65 164,50 206,31 238,13 238,98 18,98" fill="url(#shArea)" />
    <polyline points="18,79 64,71 114,65 164,50 206,31 238,13" fill="none" stroke="#facc15" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
    <polygon points="225,11 245,9 238,25" fill="#facc15" />
    ${numCircle({ id, accent, hero: true })}
    ${cornerTag({ width: 258, height: 98, text: tag, bg: '#15803d', fg: '#ffffff', pos: 'tr', hero: true })}
  </svg>`;
}

// HERO 3 (AIRY LIGHT SKY): Wellington Beehive + Enlarged Clean 130-Seat Hemicycle (NO micro text!)
function renderNzParliament({ id, cornerTag: tag, accent }) {
  const seats = [];
  const rows = [
    { r: 24, count: 16 },
    { r: 34, count: 22 },
    { r: 44, count: 28 },
    { r: 54, count: 32 },
    { r: 64, count: 32 },
  ];
  for (const row of rows) {
    for (let i = 0; i < row.count; i += 1) {
      const frac = i / (row.count - 1);
      const angle = Math.PI - frac * Math.PI;
      const cx = 148 + Math.cos(angle) * row.r;
      const cy = 89 - Math.sin(angle) * row.r;
      let fill = '#dc2626';
      if (frac > 0.445 && frac <= 0.505) fill = '#eab308';
      else if (frac > 0.505) fill = '#1d4ed8';
      seats.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="3.2" fill="${fill}" />`);
    }
  }
  return `<svg viewBox="0 0 258 98" xmlns="http://www.w3.org/2000/svg">
    <rect width="258" height="98" fill="#ebf3fa" />
    <rect y="89" width="258" height="9" fill="#d3e3f0" />
    <!-- Iconic Wellington Beehive left -->
    <g fill="#e6e0d4" stroke="#475569" stroke-width="0.9">
      <rect x="14" y="75" width="44" height="14" fill="#64748b" />
      <polygon points="18,75 54,75 51,64 21,64" />
      <polygon points="21,64 51,64 48,54 24,54" />
      <polygon points="24,54 48,54 45,45 27,45" />
      <polygon points="28,45 44,45 41,37 31,37" />
      <polygon points="32,37 40,37 38,31 34,31" fill="#64748b" />
    </g>
    <!-- Crisp white hemicycle arc -->
    <path d="M 72,89 A 76,76 0 0 1 224,89 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
    ${seats.join('')}
    <!-- 66-seat majority threshold dashed line -->
    <line x1="148" y1="16" x2="148" y2="89" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="3.5,2.5" />
    <!-- Subtle color dots legend on left base (no tiny text!) -->
    <circle cx="148" cy="83" r="4" fill="#0f1d33" />
    ${numCircle({ id, accent, hero: true })}
    ${cornerTag({ width: 258, height: 98, text: tag, bg: '#0f1d33', fg: '#ffffff', pos: 'tr', hero: true })}
  </svg>`;
}

// SEC 4 (DARK NIGHT SKY — 2 of ONLY 2 DARK PANELS): Ukraine — 155 Russian Drones vs Air Defences
function renderUkraineDrones({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 194 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="uaNight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0b1529" />
        <stop offset="100%" stop-color="#1b3154" />
      </linearGradient>
    </defs>
    <rect width="194" height="64" fill="url(#uaNight)" />
    <g stroke="#38bdf8" stroke-opacity="0.35" stroke-width="1" fill="none">
      <circle cx="96" cy="60" r="24" stroke-dasharray="3,3" /><circle cx="96" cy="60" r="44" stroke-dasharray="3,3" />
    </g>
    <line x1="36" y1="56" x2="94" y2="27" stroke="#fde047" stroke-width="1.7" stroke-dasharray="4,2" />
    <line x1="112" y1="56" x2="142" y2="29" stroke="#fde047" stroke-width="1.7" stroke-dasharray="4,2" />
    <g fill="#f8fafc">
      <polygon points="56,18 70,14 66,23" /><polygon points="104,14 118,11 113,19" />
      <polygon points="134,28 148,24 144,33" /><polygon points="74,31 88,27 84,36" />
    </g>
    <circle cx="94" cy="27" r="5" fill="#f97316" /><circle cx="94" cy="27" r="2.4" fill="#fef08a" />
    <circle cx="142" cy="29" r="4.5" fill="#f97316" /><circle cx="142" cy="29" r="2" fill="#fef08a" />
    <g fill="#08101e">
      <rect x="0" y="50" width="194" height="14" />
      <rect x="18" y="40" width="16" height="12" /><rect x="40" y="43" width="20" height="9" />
      <rect x="150" y="41" width="22" height="11" />
    </g>
    <path d="M 116,52 L 122,32 L 128,52 M 115,39 L 129,39" stroke="#94a3b8" stroke-width="1.2" fill="none" />
    ${numCircle({ id, accent })}
    ${cornerTag({ width: 194, height: 64, text: tag, bg: '#b91c1c', fg: '#ffffff', pos: 'tr' })}
  </svg>`;
}

// SEC 5 (LIGHT SKY): Berlin Reichstag Dome & Bundestag €556bn Budget
function renderGermanyBudget({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 194 64" xmlns="http://www.w3.org/2000/svg">
    <rect width="194" height="64" fill="#e9f2f9" />
    <rect y="52" width="194" height="12" fill="#d4e2ee" />
    <path d="M 66,33 A 31,26 0 0 1 128,33 Z" fill="#93c5fd" stroke="#1e3a5f" stroke-width="1.2" />
    <path d="M 78,33 A 19,24 0 0 1 116,33 M 97,7 L 97,33 M 70,24 L 124,24" stroke="#ffffff" stroke-width="0.9" fill="none" />
    <rect x="91" y="4" width="12" height="2.2" fill="#0f172a" />
    <rect x="91" y="6.2" width="12" height="2.2" fill="#dc2626" />
    <rect x="91" y="8.4" width="12" height="2.2" fill="#facc15" />
    <rect x="26" y="33" width="142" height="26" fill="#dfd9cb" stroke="#475569" stroke-width="1" />
    <rect x="22" y="29" width="22" height="30" fill="#d6cfc0" stroke="#475569" stroke-width="0.9" />
    <rect x="150" y="29" width="22" height="30" fill="#d6cfc0" stroke="#475569" stroke-width="0.9" />
    <g fill="#f8fafc" stroke="#64748b" stroke-width="0.7">
      <rect x="64" y="38" width="5" height="21" /><rect x="76" y="38" width="5" height="21" />
      <rect x="88" y="38" width="5" height="21" /><rect x="100" y="38" width="5" height="21" />
      <rect x="112" y="38" width="5" height="21" /><rect x="124" y="38" width="5" height="21" />
    </g>
    ${numCircle({ id, accent })}
    ${cornerTag({ width: 194, height: 64, text: tag, bg: '#15803d', fg: '#ffffff', pos: 'tr' })}
  </svg>`;
}

// SEC 6 (LIGHT WARM SAND): Mombasa Kenyan Court — Grounded Flagpole + Courthouse + Resting Gavel on Block
function renderKenyaCultVerdict({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 194 64" xmlns="http://www.w3.org/2000/svg">
    <rect width="194" height="64" fill="#f4efe4" />
    <rect y="53" width="194" height="11" fill="#dfd3bc" />
    <!-- Grounded Kenyan flag on tall flagpole left of portico -->
    <line x1="28" y1="18" x2="28" y2="54" stroke="#334155" stroke-width="1.4" />
    <g stroke="#334155" stroke-width="0.4">
      <rect x="29" y="19" width="22" height="4.2" fill="#0f172a" />
      <rect x="29" y="23.2" width="22" height="4.2" fill="#b91c1c" />
      <rect x="29" y="27.4" width="22" height="4.2" fill="#15803d" />
    </g>
    <!-- Classical Kenyan courthouse center -->
    <polygon points="56,28 100,14 144,28" fill="#e6dcc8" stroke="#475569" stroke-width="1.1" />
    <rect x="62" y="28" width="76" height="25" fill="#ffffff" stroke="#64748b" stroke-width="0.9" />
    <g fill="#cbd5e1" stroke="#475569" stroke-width="0.7">
      <rect x="69" y="31" width="5.5" height="22" /><rect x="83" y="31" width="5.5" height="22" />
      <rect x="97" y="31" width="5.5" height="22" /><rect x="111" y="31" width="5.5" height="22" />
      <rect x="125" y="31" width="5.5" height="22" />
    </g>
    <!-- Grounded wooden judge gavel resting cleanly on sounding block bottom-right -->
    <rect x="148" y="51" width="32" height="5" rx="1.5" fill="#451a03" />
    <g transform="translate(148,37) rotate(-18)">
      <rect x="0" y="6" width="24" height="4.2" rx="1.2" fill="#7c2d12" />
      <rect x="16" y="0" width="11" height="15" rx="2" fill="#9a3412" stroke="#431407" stroke-width="0.9" />
    </g>
    ${numCircle({ id, accent })}
    ${cornerTag({ width: 194, height: 64, text: tag, bg: '#991b1b', fg: '#ffffff', pos: 'tr' })}
  </svg>`;
}

// SEC 7 (LIGHT WARM OCHRE): Rome UN FAO/WFP — Cracked Dry Earth, Clay Grain Bowl, Wheat & UN Alert Globe
function renderUnHungerHotspots({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 194 64" xmlns="http://www.w3.org/2000/svg">
    <rect width="194" height="64" fill="#f5ecd8" />
    <rect y="47" width="194" height="17" fill="#e2cca5" />
    <!-- Subtle cracked parched earth lines -->
    <g stroke="#b8925a" stroke-width="0.9" fill="none">
      <path d="M 10,55 L 24,51 L 34,58" /><path d="M 118,53 L 130,58 L 142,52" />
      <path d="M 48,60 L 62,55 L 74,61" />
    </g>
    <!-- Dry bending wheat stalks left -->
    <g stroke="#92400e" stroke-width="1.4" fill="none">
      <path d="M 28,53 Q 27,36 22,22" /><path d="M 38,53 Q 39,37 44,24" />
    </g>
    <g fill="#ca8a04">
      <ellipse cx="21" cy="23" rx="2.5" ry="4.2" transform="rotate(-22 21 23)" />
      <ellipse cx="26" cy="30" rx="2.3" ry="3.8" transform="rotate(14 26 30)" />
      <ellipse cx="44" cy="25" rx="2.5" ry="4.2" transform="rotate(18 44 25)" />
      <ellipse cx="39" cy="32" rx="2.3" ry="3.8" transform="rotate(-14 39 32)" />
    </g>
    <!-- Iconic terracotta empty grain bowl center -->
    <path d="M 54,32 L 118,32 C 115,53 57,53 54,32 Z" fill="#8b5a3c" stroke="#451a03" stroke-width="1.2" />
    <ellipse cx="86" cy="32" rx="32" ry="5.5" fill="#d9ba93" stroke="#451a03" stroke-width="1.1" />
    <ellipse cx="86" cy="33" rx="23" ry="2.8" fill="#b48a62" />
    <!-- Crisp UN alert globe with red hotspot markers right -->
    <circle cx="155" cy="40" r="15.5" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.1" />
    <ellipse cx="155" cy="40" rx="7.5" ry="15.5" fill="none" stroke="#7dd3fc" stroke-width="0.8" />
    <line x1="139.5" y1="40" x2="170.5" y2="40" stroke="#7dd3fc" stroke-width="0.8" />
    <circle cx="150" cy="37" r="3" fill="#dc2626" /><circle cx="160" cy="43" r="3" fill="#dc2626" /><circle cx="158" cy="33" r="2.6" fill="#ea580c" />
    ${numCircle({ id, accent })}
    ${cornerTag({ width: 194, height: 64, text: tag, bg: '#92400e', fg: '#ffffff', pos: 'tr' })}
  </svg>`;
}

// SEC 8 (LIGHT SAGE/SKY): Ottawa Supreme Court of Canada + Copper Roof + Maple Flag
function renderCanadaBill21({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 194 64" xmlns="http://www.w3.org/2000/svg">
    <rect width="194" height="64" fill="#e9f3ee" />
    <rect y="53" width="194" height="11" fill="#cce0d5" />
    <polygon points="48,29 97,11 146,29" fill="#2d6a5b" stroke="#134e4a" stroke-width="1.1" />
    <rect x="54" y="29" width="86" height="26" fill="#f1efe9" stroke="#475569" stroke-width="1" />
    <polygon points="24,36 38,27 54,36" fill="#3b7a6b" /><rect x="26" y="36" width="28" height="19" fill="#e5e2da" stroke="#64748b" stroke-width="0.8" />
    <polygon points="140,36 156,27 170,36" fill="#3b7a6b" /><rect x="140" y="36" width="28" height="19" fill="#e5e2da" stroke="#64748b" stroke-width="0.8" />
    <g fill="#334155">
      <rect x="65" y="35" width="7" height="12" /><rect x="79" y="35" width="7" height="12" />
      <rect x="93" y="35" width="8" height="20" fill="#1e293b" />
      <rect x="108" y="35" width="7" height="12" /><rect x="122" y="35" width="7" height="12" />
    </g>
    <rect x="90" y="3" width="14" height="8" fill="#ffffff" stroke="#dc2626" stroke-width="0.6" />
    <rect x="90" y="3" width="3.5" height="8" fill="#dc2626" /><rect x="100.5" y="3" width="3.5" height="8" fill="#dc2626" />
    <circle cx="97" cy="7" r="1.7" fill="#dc2626" />
    ${numCircle({ id, accent })}
    ${cornerTag({ width: 194, height: 64, text: tag, bg: '#0f1d33', fg: '#ffffff', pos: 'tr' })}
  </svg>`;
}

// SEC 9 (LIGHT COOL SLATE): London UK DWP Benefits Portal Offline — Westminster Tower + Offline Alert Screen + Shield Lock
function renderUkDwpCyber({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 194 64" xmlns="http://www.w3.org/2000/svg">
    <rect width="194" height="64" fill="#edf1f7" />
    <rect y="55" width="194" height="9" fill="#dbe3ee" />
    <!-- Crisp Elizabeth Tower (Big Ben) silhouette left -->
    <g fill="#b8c4d4" stroke="#64748b" stroke-width="0.6">
      <rect x="20" y="24" width="14" height="34" />
      <polygon points="20,24 27,8 34,24" fill="#94a3b8" />
      <circle cx="27" cy="31" r="4.2" fill="#ffffff" stroke="#475569" stroke-width="0.8" />
      <line x1="27" y1="31" x2="27" y2="28" stroke="#0f172a" stroke-width="0.8" />
      <line x1="27" y1="31" x2="29.5" y2="31" stroke="#0f172a" stroke-width="0.8" />
    </g>
    <!-- Clean GOV.UK portal window cleanly cleared below OFFLINE pill -->
    <rect x="48" y="23" width="114" height="36" rx="3" fill="#ffffff" stroke="#334155" stroke-width="1.3" />
    <rect x="48" y="23" width="114" height="9" rx="2" fill="#0f1d33" />
    <circle cx="55" cy="27.5" r="1.6" fill="#ef4444" /><circle cx="61" cy="27.5" r="1.6" fill="#fbbf24" /><circle cx="67" cy="27.5" r="1.6" fill="#4ade80" />
    <rect x="55" y="35.5" width="54" height="6" rx="1.5" fill="#fee2e2" stroke="#ef4444" stroke-width="0.7" />
    <rect x="59" y="37.5" width="28" height="2" fill="#b91c1c" />
    <rect x="55" y="44.5" width="48" height="3.5" rx="1" fill="#cbd5e1" />
    <rect x="55" y="50.5" width="36" height="3.5" rx="1" fill="#e2e8f0" />
    <!-- Security shield & gold padlock right -->
    <path d="M 122,40 C 122,31 138,31 138,40" fill="none" stroke="#b91c1c" stroke-width="2.5" />
    <rect x="118" y="39" width="24" height="16" rx="2.5" fill="#f59e0b" stroke="#0f172a" stroke-width="1.1" />
    <circle cx="130" cy="46" r="2.1" fill="#0f172a" />
    <rect x="129" y="47" width="2" height="4.2" fill="#0f172a" />
    ${numCircle({ id, accent })}
    ${cornerTag({ width: 194, height: 64, text: tag, bg: '#b91c1c', fg: '#ffffff', pos: 'tr' })}
  </svg>`;
}

// SEC 10 (LIGHT ARCTIC SKY): Severodvinsk — Nuclear Submarine Perm Surfacing in White Sea
function renderRussiaZirconSub({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 194 64" xmlns="http://www.w3.org/2000/svg">
    <rect width="194" height="41" fill="#e6f0f7" />
    <rect y="41" width="194" height="23" fill="#4e789c" />
    <line x1="0" y1="41" x2="194" y2="41" stroke="#93c5fd" stroke-width="1.2" />
    <path d="M 22,45 C 22,34 50,32 96,32 C 148,32 172,35 176,45 Z" fill="#1e293b" />
    <path d="M 88,32 L 92,16 L 112,16 L 115,32 Z" fill="#0f172a" />
    <line x1="98" y1="16" x2="98" y2="9" stroke="#0f172a" stroke-width="1.6" />
    <line x1="104" y1="16" x2="104" y2="11" stroke="#334155" stroke-width="1.2" />
    <g fill="#facc15">
      <rect x="64" y="35" width="4" height="4" rx="0.5" /><rect x="71" y="35" width="4" height="4" rx="0.5" />
      <rect x="78" y="35" width="4" height="4" rx="0.5" />
    </g>
    <path d="M 16,49 Q 58,46 100,49 T 182,49" fill="none" stroke="#e0f2fe" stroke-width="1.3" opacity="0.8" />
    <path d="M 38,56 Q 84,53 130,56 T 174,56" fill="none" stroke="#bae6fd" stroke-width="1" opacity="0.6" />
    ${numCircle({ id, accent })}
    ${cornerTag({ width: 194, height: 64, text: tag, bg: '#0f1d33', fg: '#ffffff', pos: 'tr' })}
  </svg>`;
}

// SEC 11 (BRIGHT ICE RINK): Tokyo — Athletic Figure Skater in Navy/Gold Costume Mid-Leap + Silver Blades & Ice Arcs
function renderMalininWorldRecord({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 194 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="rinkWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#dbeafe" />
        <stop offset="100%" stop-color="#eff6ff" />
      </linearGradient>
    </defs>
    <rect width="194" height="39" fill="url(#rinkWall)" />
    <rect y="39" width="194" height="25" fill="#f8fcff" />
    <!-- Subtle arena spotlight cone -->
    <polygon points="74,0 122,0 144,44 50,44" fill="#ffffff" opacity="0.45" />
    <!-- Crisp rink dasher board -->
    <line x1="0" y1="39" x2="194" y2="39" stroke="#60a5fa" stroke-width="1.6" />
    <line x1="0" y1="41" x2="194" y2="41" stroke="#cbd5e1" stroke-width="1" />
    <!-- Dynamic dual ice-blade carve trails -->
    <path d="M 14,55 Q 84,41 180,53" fill="none" stroke="#38bdf8" stroke-width="2.2" />
    <path d="M 28,59 Q 94,48 166,57" fill="none" stroke="#0284c7" stroke-width="1.1" opacity="0.55" />
    <!-- Crisp athletic figure skater in sleek navy & gold competition suit -->
    <g>
      <!-- Head -->
      <circle cx="88" cy="13.5" r="4.3" fill="#f5d0b5" stroke="#0f1d33" stroke-width="0.9" />
      <path d="M 84.5,12.5 Q 88,8.5 92,12" fill="#1e293b" />
      <!-- Graceful extended arms -->
      <path d="M 84,21 L 64,17 L 63,20 L 83,25 Z" fill="#0f1d33" />
      <path d="M 92,20 L 116,13 L 117,16 L 93,24 Z" fill="#0f1d33" />
      <!-- Sleek tapered navy torso with gold sash -->
      <path d="M 83,19 L 94,19 L 92,34 L 84,34 Z" fill="#1d4ed8" stroke="#0f1d33" stroke-width="0.8" />
      <path d="M 84,22 L 93,28" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" />
      <!-- Athletic landing leg & extended spiral leg -->
      <path d="M 88,33 L 94,33 L 98,49 L 93,50 L 89,39 Z" fill="#0f1d33" />
      <path d="M 85,33 L 71,44 L 67,41 L 82,31 Z" fill="#1e293b" />
      <!-- Silver skate blades -->
      <line x1="91" y1="51" x2="103" y2="50" stroke="#64748b" stroke-width="1.6" stroke-linecap="round" />
      <line x1="63" y1="44" x2="72" y2="41" stroke="#64748b" stroke-width="1.4" stroke-linecap="round" />
    </g>
    <!-- Sparkling gold jump star accent -->
    <polygon points="122,22 124,26 128,27 124,29 122,33 120,29 116,27 120,26" fill="#eab308" />
    ${numCircle({ id, accent })}
    ${cornerTag({ width: 194, height: 64, text: tag, bg: '#0f1d33', fg: '#ffffff', pos: 'tr' })}
  </svg>`;
}

// SEC 12 (LIGHT IVORY): Mexico City — Waving MX & US Flags + Diplomatic Lectern & Wax-Sealed Protest Dispatch
function renderMexicoDeaProtest({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 194 64" xmlns="http://www.w3.org/2000/svg">
    <rect width="194" height="64" fill="#f6f2ea" />
    <rect y="53" width="194" height="11" fill="#e6dfd1" />
    <!-- Mexican flag on flagpole left (cleanly cleared below badge #12) -->
    <line x1="21" y1="25" x2="21" y2="55" stroke="#475569" stroke-width="1.3" />
    <g stroke="#334155" stroke-width="0.6">
      <rect x="22" y="26" width="13.5" height="21" fill="#15803d" />
      <rect x="35.5" y="26" width="13.5" height="21" fill="#ffffff" />
      <rect x="49" y="26" width="13.5" height="21" fill="#dc2626" />
      <circle cx="42.2" cy="36.5" r="2.9" fill="#92400e" stroke="none" />
    </g>
    <!-- US flag on flagpole right (cleanly cleared below PROTEST pill!) -->
    <line x1="172" y1="25" x2="172" y2="55" stroke="#475569" stroke-width="1.3" />
    <g stroke="#334155" stroke-width="0.6">
      <rect x="131" y="26" width="40" height="21" fill="#ffffff" />
      <rect x="131" y="26" width="40" height="3.4" fill="#dc2626" stroke="none" />
      <rect x="131" y="32.8" width="40" height="3.4" fill="#dc2626" stroke="none" />
      <rect x="131" y="39.6" width="40" height="3.4" fill="#dc2626" stroke="none" />
      <rect x="131" y="26" width="17" height="11.5" fill="#1e3a8a" stroke="none" />
    </g>
    <!-- Diplomatic protest note with crisp crimson wax seal center -->
    <rect x="75" y="21" width="42" height="35" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.2" />
    <rect x="81" y="26.5" width="30" height="2.8" fill="#991b1b" />
    <line x1="81" y1="33.5" x2="111" y2="33.5" stroke="#64748b" stroke-width="1.4" />
    <line x1="81" y1="38.5" x2="108" y2="38.5" stroke="#64748b" stroke-width="1.4" />
    <line x1="81" y1="43.5" x2="98" y2="43.5" stroke="#64748b" stroke-width="1.4" />
    <circle cx="107" cy="47.5" r="4.5" fill="#b91c1c" stroke="#fef08a" stroke-width="1" />
    ${numCircle({ id, accent })}
    ${cornerTag({ width: 194, height: 64, text: tag, bg: '#0f1d33', fg: '#ffffff', pos: 'tr' })}
  </svg>`;
}

// SEC 13 (LIGHT MINT/SKY): New York Wall St — Crisp NYSE Facade + 6-Bar Candlestick Rally & Bold Emerald Surge Arrow
function renderWallStreetRally({ id, cornerTag: tag, accent }) {
  return `<svg viewBox="0 0 194 64" xmlns="http://www.w3.org/2000/svg">
    <rect width="194" height="64" fill="#eaf6ef" />
    <g stroke="#cde4d5" stroke-width="0.7">
      <line x1="0" y1="22" x2="194" y2="22" /><line x1="0" y1="43" x2="194" y2="43" />
    </g>
    <!-- Crisp classical NYSE pediment left -->
    <polygon points="14,30 48,16 82,30" fill="#e5e0d3" stroke="#334155" stroke-width="1" />
    <rect x="18" y="30" width="60" height="28" fill="#ffffff" stroke="#475569" stroke-width="0.9" />
    <g fill="#cbd5e1" stroke="#475569" stroke-width="0.6">
      <rect x="23" y="32" width="5" height="26" /><rect x="34" y="32" width="5" height="26" />
      <rect x="45" y="32" width="5" height="26" /><rect x="56" y="32" width="5" height="26" />
      <rect x="67" y="32" width="5" height="26" />
    </g>
    <!-- 6-bar rising candlestick chart with wicks -->
    <g stroke="#15803d" stroke-width="1.1">
      <line x1="94" y1="42" x2="94" y2="56" /><rect x="90" y="45" width="8" height="8" fill="#4ade80" />
      <line x1="108" y1="38" x2="108" y2="54" /><rect x="104" y="41" width="8" height="9" fill="#4ade80" />
      <line x1="122" y1="34" x2="122" y2="50" /><rect x="118" y="37" width="8" height="9" fill="#22c55e" />
      <line x1="136" y1="29" x2="136" y2="46" /><rect x="132" y="32" width="8" height="10" fill="#22c55e" />
      <line x1="150" y1="23" x2="150" y2="42" /><rect x="146" y="26" width="8" height="11" fill="#16a34a" />
      <line x1="164" y1="17" x2="164" y2="38" /><rect x="160" y="20" width="8" height="12" fill="#16a34a" />
    </g>
    <!-- Bold emerald surge arrow -->
    <polyline points="88,53 114,44 138,34 160,23 180,14" fill="none" stroke="#15803d" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
    <polygon points="171,12 185,11 179,23" fill="#15803d" />
    ${numCircle({ id, accent })}
    ${cornerTag({ width: 194, height: 64, text: tag, bg: '#15803d', fg: '#ffffff', pos: 'tr' })}
  </svg>`;
}

const ART_RENDERERS = {
  'hormuz-oman': renderHormuzOman,
  'china-stocks-surge': renderChinaStocksSurge,
  'nz-parliament': renderNzParliament,
  'ukraine-drones': renderUkraineDrones,
  'germany-budget': renderGermanyBudget,
  'kenya-cult-verdict': renderKenyaCultVerdict,
  'un-hunger-hotspots': renderUnHungerHotspots,
  'canada-bill21': renderCanadaBill21,
  'uk-dwp-cyber': renderUkDwpCyber,
  'russia-zircon-sub': renderRussiaZirconSub,
  'malinin-world-record': renderMalininWorldRecord,
  'mexico-dea-protest': renderMexicoDeaProtest,
  'wall-street-rally': renderWallStreetRally,
};

export function renderPosterIllustration(artKey, opts) {
  const fn = ART_RENDERERS[artKey];
  if (!fn) {
    throw new Error(`Unknown poster illustration key: "${artKey}"`);
  }
  return fn(opts);
}
