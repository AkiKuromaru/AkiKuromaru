import { C, svgDoc, frame, mono, rng } from '../lib/ui.mjs';
import { pixelText } from '../lib/font.mjs';

const W = 840;
const H = 178;

// Small flower for the footer garden strip (5x5 plus-petals + stem).
function miniFlower(x, y, petal, center = '#f4d58d') {
  return `<rect x="${x + 2}" y="${y}" width="2" height="2" fill="${petal}"/>`
    + `<rect x="${x}" y="${y + 2}" width="2" height="2" fill="${petal}"/>`
    + `<rect x="${x + 4}" y="${y + 2}" width="2" height="2" fill="${petal}"/>`
    + `<rect x="${x + 2}" y="${y + 4}" width="2" height="2" fill="${petal}"/>`
    + `<rect x="${x + 2}" y="${y + 2}" width="2" height="2" fill="${center}"/>`
    + `<rect x="${x + 2}" y="${y + 6}" width="2" height="4" fill="#4a7c6f"/>`;
}

function butterfly(x, y, s = 2) {
  return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#ff8fa3"/>`
    + `<rect x="${x + 2 * s}" y="${y}" width="${s}" height="${s}" fill="#ff8fa3"/>`
    + `<rect x="${x + s}" y="${y + s}" width="${s}" height="${s}" fill="#d9677d"/>`;
}

export function footer({ profile }) {
  const f = profile.footer;
  const railY = 140;
  const r = rng(7);
  const petals = ['#ffffff', '#f7a8b8', '#cbb9ec', '#e0a6ca'];
  // Garden strip: flowers rooted along the cream bed instead of train sleepers.
  let flowers = '';
  let x = 10;
  while (x < W - 10) {
    flowers += miniFlower(x, railY - 8, petals[Math.floor(r() * petals.length)], r() < 0.5 ? '#f4d58d' : '#ffffff');
    x += 16 + Math.floor(r() * 18);
  }
  const sparkles = [[60, 40], [770, 56], [700, 26], [120, 96]].map(([x, y], i) => pixelText('✦', { x, y, scale: 2, fill: i % 2 ? C.orange : C.yellow, cls: 'tw' }).replace('class="tw"', `class="tw" style="animation-delay:-${i * 0.6}s"`)).join('');

  const css = `
  .tw{animation:twinkle 2.4s steps(2) infinite}
  @keyframes twinkle{50%{opacity:.2}}
  .loop{animation:loop 16s linear infinite}
  @keyframes loop{from{transform:translateX(860px)}to{transform:translateX(-140px)}}
  .flutter{animation:flutter 1.4s steps(2) infinite}
  @keyframes flutter{50%{transform:translateY(-4px)}}`;
  const defs = `<clipPath id="fc"><rect x="4" y="8" width="824" height="160" rx="16"/></clipPath>`;

  const body = `${frame(4, 8, 824, 160)}
${pixelText(f.title, { x: 416, y: 34, scale: 5, fill: C.ink, shadow: C.orange, shadowOffset: 3, anchor: 'middle' })}
${mono(416, 96, f.quote, { size: 13, fill: C.muted, anchor: 'middle', extra: ' font-style="italic"' })}
${sparkles}
<g clip-path="url(#fc)">
  <rect x="4" y="${railY + 6}" width="824" height="30" fill="${C.cream}"/>
  ${flowers}
  <g class="loop"><g class="flutter">${butterfly(20, railY - 26, 3)}</g></g>
  <g class="loop" style="animation-delay:-7s"><g class="flutter" style="animation-delay:-.6s">${butterfly(60, railY - 34, 2)}</g></g>
</g>
<rect x="4" y="8" width="824" height="160" rx="16" fill="none" stroke="${C.ink}" stroke-width="3"/>`;

  return svgDoc({ w: W, h: H, title: `${f.title} ${f.quote}`, body, css, defs });
}
