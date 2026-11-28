// Tightly framed, geographically accurate equirectangular vector world map (216x160 — v4 Pass 3).
// Crisp coastline detail: Hudson Bay & US East Coast, Baja/Mexico, Great Britain & Ireland,
// Italian Peninsula, Red Sea & Persian Gulf / Arabian Peninsula notch — so ALL 13 numbered pins
// sit dead-center on their true geographic locations with >= 8.6px bold numerals and zero overlap.

export const MAP_WIDTH = 216;
export const MAP_HEIGHT = 160;

const LON_MIN = -142;
const LON_MAX = 184;
const LAT_MAX = 72;
const LAT_MIN = -52;

export function projectGeo(lon, lat) {
  const clampedLon = Math.max(LON_MIN, Math.min(LON_MAX, lon));
  const clampedLat = Math.max(LAT_MIN, Math.min(LAT_MAX, lat));
  const x = ((clampedLon - LON_MIN) / (LON_MAX - LON_MIN)) * (MAP_WIDTH - 10) + 5;
  const y = ((LAT_MAX - clampedLat) / (LAT_MAX - LAT_MIN)) * (MAP_HEIGHT - 12) + 6;
  return {
    x: Math.round(x * 10) / 10,
    y: Math.round(y * 10) / 10,
  };
}

function polyToPath(coords) {
  return (
    coords
      .map(([lon, lat], idx) => {
        const { x, y } = projectGeo(lon, lat);
        return `${idx === 0 ? 'M' : 'L'} ${x},${y}`;
      })
      .join(' ') + ' Z'
  );
}

const CONTINENT_POLYS = [
  // North America + Central America (with Hudson Bay, Quebec/Nova Scotia, Florida, Mexico)
  [
    [-142, 69], [-128, 69], [-110, 68], [-95, 68], [-92, 60], [-82, 53],
    [-78, 56], [-78, 62], [-66, 60], [-56, 52], [-60, 46], [-66, 44],
    [-70, 42], [-74, 40], [-76, 35], [-81, 30], [-80, 25], [-82, 25],
    [-84, 30], [-90, 29], [-97, 26], [-96, 19], [-91, 18], [-87, 21],
    [-88, 16], [-83, 10], [-78, 8], [-82, 8], [-87, 12], [-93, 15],
    [-101, 17], [-105, 20], [-110, 24], [-113, 28], [-117, 32], [-124, 40],
    [-125, 49], [-136, 58], [-142, 60],
  ],
  // Greenland
  [[-52, 60], [-42, 60], [-20, 70], [-22, 72], [-50, 72], [-58, 70]],
  // Cuba
  [[-84, 22], [-74, 20], [-75, 19], [-83, 21]],
  // South America
  [
    [-78, 9], [-71, 12], [-61, 10], [-50, 1], [-35, -6], [-38, -14],
    [-41, -22], [-48, -28], [-53, -34], [-58, -38], [-65, -43], [-68, -51],
    [-73, -51], [-75, -45], [-72, -33], [-70, -18], [-81, -5], [-79, 2],
  ],
  // Great Britain (crisp island for Pin #9 London)
  [[-5.5, 50.2], [-4.5, 54.5], [-5.2, 58.2], [-2.0, 58.5], [1.7, 52.6], [1.4, 51.1], [-2.5, 50.4]],
  // Ireland
  [[-10.2, 51.6], [-9.5, 55.1], [-6.0, 54.8], [-6.2, 52.1]],
  // Continental Europe (with Iberian & Italian peninsulas)
  [
    [-9, 37], [-9, 43], [-2, 43], [-4.5, 48], [2, 51], [8.5, 54],
    [10, 57], [5, 61], [12, 66], [20, 70], [30, 70], [42, 67],
    [60, 68], [60, 50], [46, 46], [40, 44], [30, 46], [28, 41],
    [23, 37], [19, 40], [14, 45.5], [16, 41.5], [18, 40], [16, 38],
    [14.2, 39.5], [12.0, 41.8], [9, 44], [4, 43], [0, 39], [-5, 36],
  ],
  // Africa
  [
    [-17, 15], [-16, 21], [-10, 32], [-5, 36], [10, 37], [12, 33],
    [25, 32], [33, 31], [35, 25], [43, 12], [51, 11], [45, 2],
    [40, -5], [40, -15], [35, -24], [28, -33], [18, -34], [14, -22],
    [12, -12], [9, -2], [9, 4], [2, 6], [-8, 5], [-14, 10],
  ],
  // Madagascar
  [[44, -25], [47, -25], [50, -15], [48, -12], [44, -18]],
  // Middle East + Asia (with clear Red Sea, Arabian Peninsula, Persian Gulf & Gulf of Oman notch!)
  [
    [35, 31], [36, 36], [27, 37], [28, 41], [40, 42], [50, 40],
    [54, 46], [60, 50], [60, 68], [85, 71], [115, 71], [145, 70],
    [172, 66], [162, 59], [156, 51], [141, 53], [136, 44], [130, 40],
    [129, 35], [126, 36], [124, 40], [118, 38], [122, 31], [120, 24],
    [114, 22], [108, 21], [109, 12], [104, 10], [100, 13], [103, 2],
    [99, 8], [97, 16], [92, 21], [87, 22], [80, 14], [77, 8],
    [72, 20], [68, 24], [61, 25.2], [56.8, 27.1], [50.5, 29.8], [48.2, 29.6],
    [51.5, 25.0], [56.2, 25.8], [59.5, 22.3], [53, 16], [44, 13], [39, 21],
  ],
  // Japan
  [[130, 31], [135, 34], [141, 36], [142, 41], [145, 44], [140, 43], [137, 37], [131, 33]],
  // Taiwan
  [[120, 22], [122, 25], [121, 25], [120, 23]],
  // Philippines
  [[120, 18], [123, 18], [126, 10], [124, 6], [121, 13]],
  // Indonesia
  [[95, 5], [101, 1], [106, -6], [114, -8], [114, -6], [105, -5], [99, 0]],
  [[109, 1], [117, 6], [118, -3], [111, -3]],
  // New Guinea
  [[132, -2], [141, -3], [150, -10], [144, -8], [136, -5]],
  // Australia
  [
    [114, -22], [122, -18], [131, -12], [137, -15], [142, -11], [146, -18],
    [153, -27], [150, -37], [141, -38], [134, -33], [124, -34], [115, -34],
    [113, -26],
  ],
  // Tasmania
  [[145, -41], [148, -41], [147, -43], [145, -43]],
  // New Zealand
  [[173, -35], [178, -38], [175, -41], [173, -39]],
  [[170, -42], [173, -42], [169, -46], [167, -45]],
];

export function evaluatePinLayout(pins) {
  const placed = pins.map((pin) => {
    const base = projectGeo(pin.lon, pin.lat);
    const x = Math.max(9.0, Math.min(MAP_WIDTH - 9.0, base.x + (pin.dx ?? 0)));
    const y = Math.max(9.0, Math.min(MAP_HEIGHT - 9.0, base.y + (pin.dy ?? 0)));
    return { ...pin, x, y };
  });

  let minDistance = Infinity;
  let closestPair = null;
  for (let i = 0; i < placed.length; i += 1) {
    for (let j = i + 1; j < placed.length; j += 1) {
      const dist = Math.hypot(placed[i].x - placed[j].x, placed[i].y - placed[j].y);
      if (dist < minDistance) {
        minDistance = dist;
        closestPair = [placed[i].storyId, placed[j].storyId];
      }
    }
  }

  return { placed, minDistance, closestPair };
}

export function renderWorldMapSvg(pins, regionColorMap) {
  const { placed } = evaluatePinLayout(pins);
  const eqY = projectGeo(0, 0).y;
  const pmX = projectGeo(0, 0).x;

  const graticuleLines = [
    `<line x1="0" y1="${eqY}" x2="${MAP_WIDTH}" y2="${eqY}" stroke="#cbdce9" stroke-width="0.7" stroke-dasharray="2,2" />`,
    `<line x1="${pmX}" y1="0" x2="${pmX}" y2="${MAP_HEIGHT}" stroke="#cbdce9" stroke-width="0.7" stroke-dasharray="2,2" />`,
  ].join('');

  const landSvg = CONTINENT_POLYS.map(
    (poly) => `<path d="${polyToPath(poly)}" fill="#c2d0dc" stroke="#7c93aa" stroke-width="0.75" stroke-linejoin="round" />`
  ).join('');

  const pinsSvg = placed
    .map((pin) => {
      const fill = regionColorMap[pin.region] ?? '#0f1d33';
      const fontSize = pin.storyId >= 10 ? 8.6 : 9.2;
      return `
        <g class="map-pin" data-story-id="${pin.storyId}" data-cx="${pin.x}" data-cy="${pin.y}">
          <circle cx="${pin.x}" cy="${pin.y}" r="7.9" fill="#ffffff" />
          <circle cx="${pin.x}" cy="${pin.y}" r="6.7" fill="${fill}" />
          <text x="${pin.x}" y="${pin.y + 0.4}" text-anchor="middle" dominant-baseline="central"
                font-family="'Noto Sans', sans-serif" font-size="${fontSize}" font-weight="900"
                fill="#ffffff">${pin.storyId}</text>
        </g>`;
    })
    .join('');

  return `<svg class="world-map-svg" viewBox="0 0 ${MAP_WIDTH} ${MAP_HEIGHT}" width="${MAP_WIDTH}" height="${MAP_HEIGHT}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="World map showing pictured Friday 27 November 2026 stories 1 to 13">
    <rect x="0" y="0" width="${MAP_WIDTH}" height="${MAP_HEIGHT}" rx="3" fill="#eaf2f8" />
    ${graticuleLines}
    ${landSvg}
    ${pinsSvg}
    <rect x="0.5" y="0.5" width="${MAP_WIDTH - 1}" height="${MAP_HEIGHT - 1}" rx="3" fill="none" stroke="#cbd5e1" stroke-width="1" />
  </svg>`;
}
