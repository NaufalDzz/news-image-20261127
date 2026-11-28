// Headless Chromium CDP renderer and automated quality gate for news-image-20261127 (v3).
// Zero third-party dependencies: uses Node built-in WebSocket + child_process + fs.

import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { editionData } from './edition-data.mjs';
import { renderBroadsheetHtml } from './broadsheet-html.mjs';
import { evaluatePinLayout } from './world-map.mjs';

const REPO_DIR = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST_DIR = join(REPO_DIR, 'dist');
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/var/lib/openbot/.cache/ms-playwright/chromium-1255/chrome-linux-arm64/chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
].filter(Boolean);

const ALLOWED_CERTAINTIES = new Set(['OFFICIAL', 'CONFIRMED', 'REPORTED', 'CLAIM', 'OFFICIAL / CLAIM']);

function findChrome() {
  for (const candidate of CHROME_CANDIDATES) {
    if (existsSync(candidate)) return candidate;
  }
  throw new Error(`No Chromium binary found in: ${CHROME_CANDIDATES.join(', ')}`);
}

function validateEditionData(data) {
  const errors = [];
  const allStories = [...data.heroes, ...data.secondaries, ...data.briefs];
  const totalCount = allStories.length;

  if (totalCount < 29 || totalCount > 32) {
    errors.push(`Story count ${totalCount} outside v3 sweet spot [29, 32]`);
  }
  if (data.heroes.length !== 3) {
    errors.push(`Expected exactly 3 hero leads, got ${data.heroes.length}`);
  }
  if (data.secondaries.length !== 10) {
    errors.push(`Expected exactly 10 illustrated secondaries (2x5), got ${data.secondaries.length}`);
  }
  if (data.briefs.length > 18) {
    errors.push(`Too many lower briefs (${data.briefs.length}); keep <= 18 (<=9 per col) for 300px clarity`);
  }
  if (data.regions.length !== 9) {
    errors.push(`Expected all 9 global regions, got ${data.regions.length}`);
  }
  if (data.numbersRibbon.length !== 5) {
    errors.push(`Expected 5 sidebar metrics in THE DAY IN NUMBERS, got ${data.numbersRibbon.length}`);
  }
  if (data.timeline.length < 5 || data.timeline.length > 7) {
    errors.push(`Expected 5-7 UTC timeline entries, got ${data.timeline.length}`);
  }
  if (data.mapPins.length !== 13) {
    errors.push(`Expected exactly 13 map pins matching pictured stories 1–13, got ${data.mapPins.length}`);
  }

  // Sequential story IDs & certainty tags
  const storyById = new Map();
  const regionActualCounts = Object.fromEntries(data.regions.map((r) => [r.id, 0]));
  for (let i = 0; i < allStories.length; i += 1) {
    const s = allStories[i];
    const expectedId = i + 1;
    if (s.id !== expectedId) {
      errors.push(`Story index ${i} has id ${s.id}, expected ${expectedId}`);
    }
    storyById.set(s.id, s);
    if (!Object.hasOwn(regionActualCounts, s.region)) {
      errors.push(`Story #${s.id} references unknown region "${s.region}"`);
    } else {
      regionActualCounts[s.region] += 1;
    }
    if (!s.certainty || !ALLOWED_CERTAINTIES.has(s.certainty)) {
      errors.push(`Story #${s.id} has invalid certainty "${s.certainty}"`);
    }
  }

  for (const r of data.regions) {
    if (regionActualCounts[r.id] <= 0) {
      errors.push(`Region "${r.id}" has 0 stories — all 9 regions must be covered`);
    }
    if (r.count !== regionActualCounts[r.id]) {
      errors.push(`Region "${r.id}" declared count=${r.count} != actual ${regionActualCounts[r.id]}`);
    }
  }

  // Chronological UTC timeline check
  let prevMin = -1;
  for (const item of data.timeline) {
    const match = /^(\d{2}):(\d{2})$/.exec(item.utc);
    if (!match) {
      errors.push(`Timeline UTC "${item.utc}" not HH:MM`);
    } else {
      const mins = Number(match[1]) * 60 + Number(match[2]);
      if (mins < prevMin) {
        errors.push(`Timeline out of chronological order at ${item.utc}`);
      }
      prevMin = mins;
    }
  }

  // Sidebar numeric consistency check
  for (const metric of data.numbersRibbon) {
    const story = storyById.get(metric.storyId);
    if (!story) {
      errors.push(`Number "${metric.value}" points to missing story #${metric.storyId}`);
      continue;
    }
    const haystack = [story.headline, story.deck, story.detail, story.bannerText]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    const token = (metric.verifyToken ?? metric.value).toLowerCase();
    if (!haystack.includes(token)) {
      errors.push(
        `Number "${metric.value}" (token "${token}") not reflected in Story #${metric.storyId}`
      );
    }
  }

  // Map pins must exactly match pictured stories 1..13 & avoid overlap
  const pinIds = new Set(data.mapPins.map((p) => p.storyId));
  for (let id = 1; id <= 13; id += 1) {
    if (!pinIds.has(id)) {
      errors.push(`Missing map pin for pictured story #${id}`);
    }
  }
  const pinEval = evaluatePinLayout(data.mapPins);
  if (pinEval.minDistance < 15.0) {
    errors.push(
      `Map pins #${pinEval.closestPair[0]} and #${pinEval.closestPair[1]} are ${pinEval.minDistance.toFixed(1)}px apart (< 15px minimum)`
    );
  }
  for (const pin of data.mapPins) {
    const pinnedStory = storyById.get(pin.storyId);
    if (!pinnedStory) {
      errors.push(`Map pin references unknown story #${pin.storyId}`);
    } else if (pinnedStory.region !== pin.region) {
      errors.push(`Map pin #${pin.storyId} region "${pin.region}" != story region "${pinnedStory.region}"`);
    }
  }

  // Zero excluded-date leaks and zero distrust-trigger leaks across all stories/strips
  const contentCorpus = [
    data.meta.deck,
    ...data.heroes.map((h) => `${h.cityTag} ${h.beat} ${h.headline} ${h.deck} ${h.bannerText} ${h.source}`),
    ...data.secondaries.map((s) => `${s.cityTag} ${s.beat} ${s.headline} ${s.bannerText} ${s.source}`),
    ...data.briefs.map((b) => `${b.location} ${b.headline} ${b.detail} ${b.source}`),
    ...data.timeline.map((t) => t.label),
    ...data.numbersRibbon.map((m) => `${m.value} ${m.label}`),
  ]
    .join('\n')
    .toLowerCase();

  for (const kw of data.dateCheck.excludedKeywords) {
    if (contentCorpus.includes(kw.toLowerCase())) {
      errors.push(`Excluded/forbidden keyword leaked into broadsheet content: "${kw}"`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`Edition data validation failed:\n  - ${errors.join('\n  - ')}`);
  }

  return { totalCount, minPinDistance: pinEval.minDistance };
}

async function launchChromeAndConnect(chromePath) {
  const proc = spawn(
    chromePath,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1024,1024',
      '--remote-debugging-port=0',
      'about:blank',
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );

  const wsUrl = await new Promise((resolve, reject) => {
    let stderrBuf = '';
    const timer = setTimeout(() => {
      reject(new Error(`Timed out waiting for Chrome DevTools WS URL. Stderr:\n${stderrBuf}`));
    }, 15000);

    proc.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString();
      const match = /DevTools listening on (ws:\/\/[^\s]+)/.exec(stderrBuf);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
    proc.on('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited early (${code}). Stderr:\n${stderrBuf}`));
    });
  });

  const urlObj = new URL(wsUrl);
  const listRes = await fetch(`http://${urlObj.host}/json/list`);
  const targets = await listRes.json();
  const pageTarget = targets.find((t) => t.type === 'page');
  if (!pageTarget?.webSocketDebuggerUrl) {
    proc.kill('SIGKILL');
    throw new Error('Could not find Chrome page target');
  }

  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(`CDP error: ${JSON.stringify(msg.error)}`));
      else resolve(msg.result);
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  return { proc, ws, send };
}

function optimizePngAndMakeThumb(pngPath, thumbPath) {
  const py = `
from PIL import Image
import os, sys
src, thumb = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
assert im.size == (1024, 1024), f"Expected 1024x1024, got {im.size}"
im.resize((300, 300), Image.Resampling.LANCZOS).save(thumb, format="PNG", optimize=True)
im.save(src, format="PNG", optimize=True, compress_level=9)
if os.path.getsize(src) > 950000:
    pal = im.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    pal.save(src, format="PNG", optimize=True, compress_level=9)
print("OK", im.size, os.path.getsize(src))
`;
  execFileSync('python3', ['-c', py, pngPath, thumbPath], { stdio: 'pipe' });
}

async function main() {
  mkdirSync(DIST_DIR, { recursive: true });
  const dataSummary = validateEditionData(editionData);

  const html = renderBroadsheetHtml(editionData);
  const htmlPath = join(DIST_DIR, 'broadsheet.html');
  writeFileSync(htmlPath, html, 'utf8');

  const chromePath = findChrome();
  const { proc, ws, send } = await launchChromeAndConnect(chromePath);

  try {
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1024,
      height: 1024,
      deviceScaleFactor: 1,
      mobile: false,
    });

    await send('Page.navigate', { url: `file://${htmlPath}` });
    await new Promise((r) => setTimeout(r, 450));

    const auditEval = await send('Runtime.evaluate', {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
        await document.fonts.ready;
        const root = document.documentElement;
        const page = document.querySelector('.page');
        const pageRect = page.getBoundingClientRect();
        const failures = [];

        if (root.scrollWidth > 1024 || root.scrollHeight > 1024) {
          failures.push(\`Root overflow: scroll=\${root.scrollWidth}x\${root.scrollHeight}\`);
        }
        if (Math.round(pageRect.width) !== 1024 || Math.round(pageRect.height) !== 1024) {
          failures.push(\`Page box mismatch: \${pageRect.width.toFixed(1)}x\${pageRect.height.toFixed(1)}\`);
        }
        if (page.scrollHeight > 1024 || page.scrollWidth > 1024) {
          failures.push(\`Page inner overflow: \${page.scrollWidth}x\${page.scrollHeight}\`);
        }

        const fitEls = [...document.querySelectorAll('.check-fit')];
        for (const el of fitEls) {
          if (el.scrollWidth > el.clientWidth + 1) {
            failures.push(\`Horizontal clip [\${el.dataset.audit || el.className}]: \${el.scrollWidth} > \${el.clientWidth} :: "\${el.textContent.trim().slice(0, 50)}"\`);
          }
          if (el.scrollHeight > el.clientHeight + 1) {
            failures.push(\`Vertical clip [\${el.dataset.audit || el.className}]: \${el.scrollHeight} > \${el.clientHeight} :: "\${el.textContent.trim().slice(0, 50)}"\`);
          }
        }

        const fontFloorChecks = [
          { sel: '.masthead-date', min: 58, label: 'Masthead date' },
          { sel: '.num-val', min: 24.5, label: 'Sidebar number' },
          { sel: '.hero-headline', min: 19.5, label: 'Hero headline' },
          { sel: '.hero-deck', min: 11.0, label: 'Hero deck' },
          { sel: '.sec-headline', min: 14.3, label: 'Secondary headline' },
          { sel: '.brief-hl', min: 11.8, label: 'Brief headline' },
          { sel: '.brief-sub', min: 10.0, label: 'Brief detail' },
          { sel: '.dc-item', min: 9.1, label: 'Date check item' },
        ];
        const fontMetrics = {};
        for (const chk of fontFloorChecks) {
          const els = [...document.querySelectorAll(chk.sel)];
          if (els.length === 0) {
            failures.push(\`Missing selector \${chk.sel}\`);
            continue;
          }
          const sizes = els.map((el) => parseFloat(getComputedStyle(el).fontSize));
          const minFound = Math.min(...sizes);
          fontMetrics[chk.label] = Number(minFound.toFixed(2));
          if (minFound + 0.01 < chk.min) {
            failures.push(\`\${chk.label} font \${minFound.toFixed(2)}px < floor \${chk.min}px\`);
          }
        }

        // Global HTML micro-text audit: zero non-SVG text nodes below 9.0px!
        let minHtmlFont = Infinity;
        for (const el of document.querySelectorAll('.page *')) {
          if (el.closest('svg') || el.tagName.toLowerCase() === 'svg') continue;
          const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 0);
          if (!hasText) continue;
          const fs = parseFloat(getComputedStyle(el).fontSize);
          if (fs < minHtmlFont) minHtmlFont = fs;
          if (fs + 0.01 < 9.0) {
            failures.push(\`Micro-text \${fs.toFixed(1)}px < 9.0px on \${el.className || el.tagName}: "\${el.textContent.trim().slice(0, 30)}"\`);
          }
        }
        fontMetrics['Global HTML min'] = Number(minHtmlFont.toFixed(2));

        const pinEls = [...document.querySelectorAll('.map-pin')];
        const centers = pinEls.map((g) => {
          const r = g.getBoundingClientRect();
          return {
            id: g.dataset.storyId,
            cx: r.left + r.width / 2,
            cy: r.top + r.height / 2,
          };
        });
        let liveMinPinDist = Infinity;
        for (let i = 0; i < centers.length; i++) {
          for (let j = i + 1; j < centers.length; j++) {
            const d = Math.hypot(centers[i].cx - centers[j].cx, centers[i].cy - centers[j].cy);
            if (d < liveMinPinDist) liveMinPinDist = d;
          }
        }
        if (liveMinPinDist < 15.0) {
          failures.push(\`Live map pin spacing \${liveMinPinDist.toFixed(1)}px < 15px\`);
        }

        const svgs = [...document.querySelectorAll('svg')];
        for (const s of svgs) {
          const r = s.getBoundingClientRect();
          if (r.width < 10 || r.height < 10) {
            failures.push(\`Collapsed SVG: \${r.width}x\${r.height}\`);
          }
        }

        return {
          failures,
          checkedFitElements: fitEls.length,
          svgCount: svgs.length,
          fontMetrics,
          liveMinPinDist: Number(liveMinPinDist.toFixed(1)),
          scroll: [page.scrollWidth, page.scrollHeight],
        };
      })()`,
    });

    const audit = auditEval.result?.value;
    if (!audit) {
      throw new Error(`DOM audit returned empty result: ${JSON.stringify(auditEval)}`);
    }
    if (audit.failures.length > 0) {
      console.error('DOM LAYOUT AUDIT FAILURES:');
      for (const f of audit.failures) console.error('  -', f);
      process.exitCode = 1;
    }

    const shot = await send('Page.captureScreenshot', {
      format: 'png',
      fromSurface: true,
      clip: { x: 0, y: 0, width: 1024, height: 1024, scale: 1 },
    });

    const outPng = join(REPO_DIR, 'entry.png');
    const thumbPng = join(DIST_DIR, 'preview_300.png');
    writeFileSync(outPng, Buffer.from(shot.data, 'base64'));
    optimizePngAndMakeThumb(outPng, thumbPng);

    const finalBytes = readFileSync(outPng).length;
    if (finalBytes > 1_048_576) {
      throw new Error(`entry.png exceeds 1 MiB limit: ${finalBytes} bytes`);
    }

    console.log(
      JSON.stringify(
        {
          status: audit.failures.length === 0 ? 'PASS' : 'FAIL',
          stories: dataSummary.totalCount,
          entryBytes: finalBytes,
          checkedFitElements: audit.checkedFitElements,
          svgCount: audit.svgCount,
          minPinDistPx: audit.liveMinPinDist,
          fontMetrics: audit.fontMetrics,
          failures: audit.failures,
        },
        null,
        2
      )
    );
  } finally {
    try {
      ws.close();
    } catch {}
    proc.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
