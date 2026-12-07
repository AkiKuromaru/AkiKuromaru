import { C, svgDoc, rng } from '../lib/ui.mjs';
import { pixelText, measure } from '../lib/font.mjs';
import { sprite, LILY_SIT, PICK_ARM, BLZ } from '../lib/sprite.mjs';

const W = 840;
const H = 300;

// Thai seasons: cool Nov-Feb, hot Mar-May, rainy Jun-Oct. Redrawn daily so the sky follows.
export function season(date) {
  const m = date.getUTCMonth() + 1;
  if (m >= 11 || m <= 2) return 'cool';
  if (m <= 5) return 'hot';
  return 'rainy';
}

const SKY = {
  cool: ['#2e2450', '#8e6bc8', '#c4b2e2'],
  hot: ['#4a3580', '#9575cd', '#e0a6ca'],
  rainy: ['#3a3060', '#7d6f9e', '#c4b2e2'],
};

function pixelCircle(cx, cy, radius, step, fill) {
  let d = '';
  for (let y = -radius; y < radius; y += step) {
    const half = Math.floor(Math.sqrt(radius * radius - (y + step / 2) ** 2) / step) * step;
    d += `M${cx - half} ${cy + y}h${half * 2}v${step}h${-half * 2}z`;
  }
  return `<path d="${d}" fill="${fill}"/>`;
}

function cloud(x, y, s, fill) {
  return `<path d="M${x + 3 * s} ${y}h${6 * s}v${s}h${2 * s}v${s}h${s}v${2 * s}h${-14 * s}v${-s}h${s}v${-s}h${3 * s}z" fill="${fill}"/>`;
}

// ---- lavender flower garden (replaces the city skyline + sky train) ----
const GROUND_Y = 232;

// 5x5 pixel flower (plus-shaped petals) + stem below. s = pixel unit.
function flower(x, y, s, petal, center = '#f4d58d') {
  const u = s;
  return `<rect x="${x + 2 * u}" y="${y}" width="${u}" height="${u}" fill="${petal}"/>`
    + `<rect x="${x}" y="${y + 2 * u}" width="${u}" height="${u}" fill="${petal}"/>`
    + `<rect x="${x + 4 * u}" y="${y + 2 * u}" width="${u}" height="${u}" fill="${petal}"/>`
    + `<rect x="${x + 2 * u}" y="${y + 4 * u}" width="${u}" height="${u}" fill="${petal}"/>`
    + `<rect x="${x + 2 * u}" y="${y + 2 * u}" width="${u}" height="${u}" fill="${center}"/>`
    + `<rect x="${x + 2 * u}" y="${y + 5 * u}" width="${u}" height="${3 * u}" fill="#4a7c6f"/>`;
}

function flowerField(r) {
  const far = ['#9575cd', '#a68fd0', '#9b8fd0'];
  const mid = ['#c4b2e2', '#e0a6ca', '#f7a8b8'];
  const near = ['#ffffff', '#f7a8b8', '#cbb9ec', '#ffffff', '#e8dcf5']; // white lilies!
  let out = '';
  let x = 8;
  while (x < W) {
    out += flower(x, 224, 1, far[Math.floor(r() * far.length)]);
    x += 9 + Math.floor(r() * 12);
  }
  x = 2;
  while (x < W) {
    out += flower(x, 234, 1, mid[Math.floor(r() * mid.length)]);
    x += 11 + Math.floor(r() * 14);
  }
  x = 4;
  while (x < W) {
    if (!(x > 115 && x < 265)) {
      out += flower(x, 244, 3, near[Math.floor(r() * near.length)], r() < 0.5 ? '#f4b942' : '#ffffff');
    }
    x += 13 + Math.floor(r() * 15);
  }
  x = 6;
  while (x < W) {
    if (!(x > 115 && x < 265)) out += flower(x, 262, 2, near[Math.floor(r() * near.length)], '#f4b942');
    x += 15 + Math.floor(r() * 18);
  }
  return out;
}

function grassTufts(r) {
  let out = '';
  for (let i = 0; i < 34; i++) {
    const x = Math.floor(r() * W);
    const y = GROUND_Y + 4 + Math.floor(r() * 58);
    out += `<rect x="${x}" y="${y}" width="${2 + Math.floor(r() * 3)}" height="2" fill="#6b4a94" opacity=".7"/>`;
  }
  return out;
}

function butterfly(x, y, s = 2, delay = 0) {
  return `<g class="flutter" style="animation-delay:-${delay}s">${
    `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#ff8fa3"/>`
    + `<rect x="${x + 2 * s}" y="${y}" width="${s}" height="${s}" fill="#ff8fa3"/>`
    + `<rect x="${x + s}" y="${y + s}" width="${s}" height="${s}" fill="#d9677d"/>`
  }</g>`;
}

export function header({ profile, date }) {
  const r = rng(42);
  const se = season(date);
  const [top, mid, bot] = SKY[se];

  const stars = Array.from({ length: 26 }, () => ({ x: Math.floor(r() * 820) + 10, y: Math.floor(r() * 110) + 14, d: (r() * 4).toFixed(1) }))
    .filter((s) => !(s.x < 480 && s.y < 175));
  const rain = se === 'rainy'
    ? Array.from({ length: 46 }, () => `<rect x="${Math.floor(r() * 860)}" y="${-20 - Math.floor(r() * 240)}" width="2" height="12" fill="#cfd8ff" opacity=".55" class="drop" style="animation-delay:-${(r() * 1.2).toFixed(2)}s"/>`).join('')
    : '';

  const titleScale = 10;
  const title = pixelText(profile.title, { x: 44, y: 34, scale: titleScale, fill: C.paper, shadow: C.ink, shadowOffset: 6 });
  const tagScale = 3;
  const tagW = measure(profile.tagline, tagScale);
  const label = `${se.toUpperCase()} SEASON`;

  const css = `
  .tw{animation:twinkle 3s steps(2) infinite}
  @keyframes twinkle{50%{opacity:.15}}
  .drift{animation:drift 60s linear infinite}
  .drift2{animation:drift 90s linear infinite}
  @keyframes drift{from{transform:translateX(-160px)}to{transform:translateX(900px)}}
  .flutter{animation:flutter 1.6s steps(2) infinite}
  @keyframes flutter{50%{transform:translateY(-4px)}}
  .sway{animation:sway 3s steps(2) infinite}
  @keyframes sway{50%{transform:translateY(-2px)}}
  .pick{animation:pick 2.2s steps(2) infinite}
  @keyframes pick{50%{transform:translate(4px,4px)}}
  .drop{animation:rain 1.2s linear infinite}
  @keyframes rain{to{transform:translate(-40px,320px)}}
  .cursor{animation:cur 1s steps(1) infinite}
  @keyframes cur{50%{opacity:0}}`;

  const defs = `
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${bot}"/></linearGradient>
  <linearGradient id="garden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b3a8c"/><stop offset="1" stop-color="#2e2450"/></linearGradient>
  <clipPath id="clip"><rect x="4" y="4" width="${W - 16}" height="${H - 16}" rx="18"/></clipPath>
  <clipPath id="type"><rect x="40" y="128" width="0" height="34"><animate attributeName="width" dur="7s" repeatCount="indefinite" calcMode="discrete" keyTimes="${typeTimes(profile.tagline.length)}" values="${typeValues(profile.tagline, tagScale)}"/></rect></clipPath>`;

  const body = `
<rect x="11" y="11" width="${W - 16}" height="${H - 16}" rx="18" fill="${C.orange}" stroke="${C.ink}" stroke-width="3"/>
<g clip-path="url(#clip)">
  <rect width="${W}" height="${H}" fill="url(#sky)"/>
  ${stars.map((s) => `<rect x="${s.x}" y="${s.y}" width="3" height="3" fill="#fff" class="tw" style="animation-delay:-${s.d}s"/>`).join('')}
  ${pixelCircle(700, 108, 42, 6, '#ffe8a3')}
  <g class="drift" opacity=".9">${cloud(80, 60, 6, '#fde2f0')}${cloud(520, 30, 5, '#fde2f0')}</g>
  <g class="drift2" style="animation-delay:-40s" opacity=".7">${cloud(300, 100, 4, '#f6d0ea')}</g>
  <rect x="0" y="${GROUND_Y}" width="${W}" height="${H - GROUND_Y}" fill="url(#garden)"/>
  ${grassTufts(r)}
  ${flowerField(r)}
  ${flower(104, 240, 3, '#ffffff', '#f4b942')}${flower(232, 240, 3, '#ffffff', '#f4b942')}${flower(118, 252, 3, '#e8dcf5', '#f4b942')}
  ${pixelText('✦', { x: 250, y: 232, scale: 2, fill: '#7ee0d6', cls: 'tw' })}
  <g class="sway" style="animation-duration:2.6s">${sprite(LILY_SIT, { x: 148, y: 168, scale: 4, palette: { V: '#cbb9ec', v: '#a68fd0', b: '#b9a3dd', S: '#ffe2d1', E: '#c86aa8' }, classes: { E: 'blink' } })}<g class="pick">${sprite(PICK_ARM, { x: 216, y: 232, scale: 4, palette: { S: '#ffe2d1' } })}</g></g>
  ${butterfly(96, 170, 7, 0)}${butterfly(248, 148, 7, 0.5)}${butterfly(580, 186, 7, 1)}${butterfly(672, 160, 7, 1.4)}${butterfly(420, 200, 7, 0.8)}
  ${pixelText('✦', { x: 90, y: 214, scale: 2, fill: '#7ee0d6', cls: 'tw' })}
  ${pixelText('✦', { x: 320, y: 226, scale: 2, fill: '#7ee0d6', cls: 'tw' })}
  ${pixelText('✦', { x: 560, y: 218, scale: 2, fill: '#7ee0d6', cls: 'tw' })}
  ${rain}
</g>
<rect x="4" y="4" width="${W - 16}" height="${H - 16}" rx="18" fill="none" stroke="${C.ink}" stroke-width="3"/>
${title}
<g clip-path="url(#type)">${pixelText(profile.tagline, { x: 46, y: 134, scale: tagScale, fill: C.paper, shadow: C.ink, shadowOffset: 2 })}</g>
<rect x="${46 + tagW + 8}" y="132" width="10" height="23" fill="${C.orange}" stroke="${C.ink}" stroke-width="2" class="cursor"><animate attributeName="x" dur="7s" repeatCount="indefinite" calcMode="discrete" keyTimes="${typeTimes(profile.tagline.length)}" values="${cursorValues(profile.tagline, tagScale)}"/></rect>
${pixelText(label, { x: W - 40, y: 26, scale: 2, fill: C.paper, shadow: C.ink, shadowOffset: 1, anchor: 'end' })}`;

  return svgDoc({ w: W, h: H, title: `${profile.title} — a pixel girl sits in a lavender flower garden at dusk picking flowers while butterflies flutter`, body, defs, css });
}

// Typewriter: reveal one glyph at a time, hold, then a short blank pause before the loop.
function typeValues(text, scale) {
  const widths = [0];
  for (let i = 1; i <= text.length; i++) widths.push(Math.ceil(measure(text.slice(0, i), scale)) + 10);
  return [...widths, 0].join(';');
}
function cursorValues(text, scale) {
  const xs = [46];
  for (let i = 1; i <= text.length; i++) xs.push(Math.ceil(46 + measure(text.slice(0, i), scale) + 8));
  return [...xs, 46].join(';');
}
function typeTimes(n) {
  const typing = 0.55;
  const steps = Array.from({ length: n + 1 }, (_, i) => +(i * typing / n).toFixed(4));
  return [...steps, 0.9].join(';');
}
