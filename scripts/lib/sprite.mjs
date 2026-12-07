import { C } from './ui.mjs';

// Pixel art as character maps: one char per pixel, '.' is transparent.
const BASE = { K: C.ink, E: C.ink, S: C.ink, W: '#ffffff', P: '#f7a8b8', p: '#d9677d', H: '#f4d58d', B: '#ff8fa3', Y: C.yellow, O: C.orange, G: '#b9a7b3', T: '#ff9a76', C: '#7ee0d6', L: '#06c755' };

// BLZ_pixel palette for the Lily chibi sprites (dark cap / lavender / pink tips / flower / eyes / hands).
export const BLZ = { O: '#2e2233', K: '#2e2233', V: '#C3B0DE', v: '#e6dcf5', W: '#F0ECF6', S: '#F4E6E0', s: '#D8BEB8', E: '#A24FA6', e: '#6E2F78', B: '#D24E86', b: '#9E2F5E', F: '#F2E8F0', D: '#F2EEF6', d: '#CFC6DC', G: '#B86FE0', g: '#D9A8F2', R: '#9A6FC0', T: '#8A66B4', t: '#5E4388', L: '#463660', X: '#7A5AA0', H: '#FFFFFF', Y: '#E8D878', M: '#2e2233', P: '#f08cc0' };

export const COW = [
  '.....HH......HH.....',
  '....KHHKKKKKKHHK....',
  '...KWWWWSSSWWWWWK...',
  '.KKKWWWWSWWWWWWWKKK.',
  'KPPKWWWWWWWWWWWWKPPK',
  '.KKKWEEWWWWWWEEWKKK.',
  '...KWEEWWWWWWEEWK...',
  '...KBBWWWWWWWWBBK...',
  '...KWPPPPPPPPPPWK...',
  '...KPPpPPPPPPpPPK...',
  '...KPPPPPPPPPPPPK...',
  '....KPPPPPPPPPPK....',
  '.....KKKKYYKKKK.....',
  '........KYYK........',
  '........KKKK........',
];

// Kuromaru's cats — gray + white, same 20x15 grid as COW (eyes blink via E).
export const CAT = [
  '..KK...........KK...',
  '.KGGK..........KGGK.',
  '.KGPGK........KGPGK.',
  '..KGGGKKKKKKKKGGGK..',
  '.KGGGGGGGGGGGGGGGGK.',
  'KGGGGGGGGGGGGGGGGGGK',
  'KGGGGEEGGGGGGEEGGGGK',
  '.KGGGEEGGGGGGEEGGGK.',
  'KGGGGGGGGPPGGGGGGGGK',
  '.KGGGGGGGPPGGGGGGGK.',
  '.KGGBGGGGGGGGGBGGGK.',
  '..KGGGGGGGGGGGGGGK..',
  '...KGGGGGGGGGGGGK...',
  '....KGGGGGGGGGGK....',
  '.....KKKKKKKKKK.....',
];

export const WCAT = CAT.map((r) => r.replace(/G/g, 'W'));

// MINI — Castorice chibi (32×32) + bodice for the garden.
export const MINI = [
  '................................',
  '................................',
  '..........OOOOOOOOOO............',
  '........OOWWWWWWWWWWOO.........',
  '.......OWWWWWWWWWWWWWWO........',
  '......OWWWWWWWWWWWWWWWWO.......',
  '.....OWWWWWWWWWWWWWWWWWWO......',
  '....OWWWWWWWWWWWWWWWWWWWWO.....',
  '....OWWWWWWWWWWWWWWWWWWWWO.....',
  '...OWWWWWWWWWWWWWWWWWWWWWWO....',
  '...OBbWBbWBbWBbWBbWBbWBbWO.....',
  '...OBWBWBWBWBWBWBWBWBWBWO......',
  '...OVVVVVVVVVVVVVVVVVVVO.......',
  '...OVVVVVVVVVVVVVVVVVVVO.......',
  '...OVVVVVVVVVVVVVVVVVVVO.......',
  '...OVVVVVVVVVVVVVVVVVVVO.......',
  '...OVSSSSSSSSSSSSSSSSVO........',
  '...OVSSSSSSSSSSSSSSSSVO........',
  '...OVSSHeeSSSSSSSSHeeVO........',
  '...OVSSSESSSSSSSSSESSVO........',
  '...OVSSSESSSSSSSSSESSVO........',
  '...OVSBSSSSSSSSSSSSBSVO........',
  '...OVSSSSSSSbbSSSSSSVO.........',
  '...OVSSSSSSSSSSSSSSVO..........',
  '...OVvSSSSSSSSSSSSvVO..........',
  '....OVvSSSSSSSSSSvVO...........',
  '.....OVvSSSSSSSSvVO............',
  '......ODDDDDDDDDDO.............',
  '.....ODDDDRRRRDDDDDO...........',
  '....ODDDDDDRYRDDDDDDDO..........',
  '....ODDDDDDDDDDDDDDDDO.........',
  '.....ODDDDDDDDDDDDDDO..........',
];

// CASTORICE — Kuromaru's avatar: Honkai Star Rail chibi (32×32) — white→lavender→purple
// hair gradient, pink+white flower crown, magenta eyes, white dress w/ ribbon bow + gold pendant.
export const LILY = [
  '................................',
  '................................',
  '..........OOOOOOOOOO............',
  '........OOWWWWWWWWWWOO.........',
  '.......OWWWWWWWWWWWWWWO........',
  '......OWWWWWWWWWWWWWWWWO.......',
  '.....OWWWWWWWWWWWWWWWWWWO......',
  '....OWWWWWWWWWWWWWWWWWWWWO.....',
  '....OWWWWWWWWWWWWWWWWWWWWO.....',
  '...OWWWWWWWWWWWWWWWWWWWWWWO....',
  '...OBbWBbWBbWBbWBbWBbWBbWO.....',
  '...OBWBWBWBWBWBWBWBWBWBWO......',
  '...OVVVVVVVVVVVVVVVVVVVO.......',
  '...OVVVVVVVVVVVVVVVVVVVO.......',
  '...OVVVVVVVVVVVVVVVVVVVO.......',
  '...OVVVVVVVVVVVVVVVVVVVO.......',
  '...OVSSSSSSSSSSSSSSSSVO........',
  '...OVSSSSSSSSSSSSSSSSVO........',
  '...OVSSHeeSSSSSSSSHeeVO........',
  '...OVSSSESSSSSSSSSESSVO........',
  '...OVSSSESSSSSSSSSESSVO........',
  '...OVSBSSSSSSSSSSSSBSVO........',
  '...OVSSSSSSSbbSSSSSSVO.........',
  '...OVSSSSSSSSSSSSSSVO..........',
  '...OVvSSSSSSSSSSSSvVO..........',
  '....OVvSSSSSSSSSSvVO...........',
  '.....OVvSSSSSSSSvVO............',
  '......ODDDDDDDDDDO.............',
  '.....ODDDDRRRRDDDDDO...........',
  '....ODDDDDDRYRDDDDDDDO..........',
  '....ODDDDDDDDDDDDDDDDO.........',
  '.....ODDDDDDDDDDDDDDO..........',
];

export const ICONS = {
  web: [
    'KKKKKKKKKKK',
    'KOOOOOOOOOK',
    'KKKKKKKKKKK',
    'KWWWWWWWWWK',
    'KWKKKWWWWWK',
    'KWWWWWWWWWK',
    'KWKKKKKWWWK',
    'KWWWWWWWWWK',
    'KKKKKKKKKKK',
  ],
  line: [
    '..KKKKKKK..',
    '.KLLLLLLLK.',
    'KLLLLLLLLLK',
    'KLWLLWLLWLK',
    'KLLLLLLLLLK',
    '.KLLLLLLLK.',
    '..KKKLKKK..',
    '....KLK....',
    '.....K.....',
  ],
  mail: [
    'KKKKKKKKKKK',
    'KKWWWWWWWKK',
    'KWKWWWWWKWK',
    'KWWKWWWKWWK',
    'KWWWKKKWWWK',
    'KWWWWWWWWWK',
    'KWWWWWWWWWK',
    'KKKKKKKKKKK',
  ],
  cat: [
    '.K.......K.',
    '.KK.....KK.',
    '.KKKKKKKKK.',
    'KKKKKKKKKKK',
    'KKWKKKKKWKK',
    'KKKKKKKKKKK',
    'KKKKKWKKKKK',
    '.KKKKKKKKK.',
    '..KK...KK..',
    '..K.....K..',
  ],
  tv: [
    '..K......K..',
    '...K....K...',
    '....K..K....',
    'KKKKKKKKKKKK',
    'KPPPPPPPPKOK',
    'KPWPPPPPPKKK',
    'KPPPPPPPPKOK',
    'KPPPPPPPPKKK',
    'KKKKKKKKKKKK',
    '.KK......KK.',
  ],
  cube: [
    '.....KK.....',
    '...KKYYKK...',
    '.KKYYYYYYKK.',
    'KYYYYYYYYYYK',
    'KKKYYYYYYKKK',
    'KOOKKYYKKTTK',
    'KOOOOKKTTTTK',
    'KOOOOOKTTTTK',
    'KOOOOOKTTTTK',
    '.KKOOOKTTKK.',
    '...KKOKKK...',
    '.....KK.....',
  ],
  sneaker: [
    '......KKK.....',
    '.....KWWWK....',
    '....KWOWWK....',
    '..KKWOWWWWKK..',
    '.KWWWWWWWWWWK.',
    'KWWOOOOOWWWWWK',
    'KKKKKKKKKKKKKK',
    '.KGGGGGGGGGGK.',
  ],
  pin: [
    '.KKKKK.',
    'KOOOOOK',
    'KOOWOOK',
    'KOOOOOK',
    '.KOOOK.',
    '..KOK..',
    '...K...',
  ],
  trophy: [
    'K.KKK.K',
    'KKYYYKK',
    '.KYYYK.',
    '..KYK..',
    '...K...',
    '..KKK..',
  ],
};

/** Render a char map at (x, y). `classes` maps a palette key to a CSS class (e.g. eyes → blink). */
export function sprite(map, { x = 0, y = 0, scale = 1, palette = {}, classes = {} } = {}) {
  const pal = { ...BASE, ...palette };
  const paths = {};
  map.forEach((row, ry) => {
    let run = 0;
    let key = null;
    const flush = (end) => {
      if (!key || key === '.') return;
      const px = x + (end - run) * scale;
      (paths[key] ??= []).push(`M${px} ${y + ry * scale}h${run * scale}v${scale}h${-run * scale}z`);
    };
    for (let rx = 0; rx <= row.length; rx++) {
      const ch = row[rx];
      if (ch === key) { run++; continue; }
      flush(rx);
      key = ch;
      run = 1;
    }
  });
  return Object.entries(paths)
    .map(([k, d]) => `<path d="${d.join('')}" fill="${pal[k] ?? C.ink}"${classes[k] ? ` class="${classes[k]}"` : ''}/>`)
    .join('');
}

export const spriteSize = (map, scale = 1) => ({ w: map[0].length * scale, h: map.length * scale });
