import { C } from './ui.mjs';

// Pixel art as character maps: one char per pixel, '.' is transparent.
const BASE = { K: C.ink, E: C.ink, S: C.ink, W: '#ffffff', P: '#f7a8b8', p: '#d9677d', H: '#f4d58d', B: '#ff8fa3', Y: C.yellow, O: C.orange, G: '#b9a7b3', T: '#ff9a76', C: '#7ee0d6', L: '#06c755' };

// BLZ_pixel palette for the Lily chibi sprites (dark cap / lavender / pink tips / flower / eyes / hands).
export const BLZ = { O: '#2e2233', K: '#2e2233', V: '#c9b8e8', v: '#e6dcf5', S: '#f7d9c4', s: '#e8b89a', E: '#7a2233', e: '#D4709A', W: '#ffffff', B: '#f4a6c0', Y: '#f3e08a', y: '#d4b85a', M: '#2e2233', H: '#FFE8E0', h: '#E8C8BC', p: '#d9677d', N: '#E8C0A8', L: '#9575CD' };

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

// MINI — cute chibi (v17 head) + lavender collar & gold-star bodice for the garden.
// 24×23 grid. Render with palette: BLZ.
export const MINI = [
  '........OOOOOO..........',
  '.......OKKKKKKKO.......',
  '......OKKKKKKKKKO......',
  '.....OKKKVVVVKKKKO.....',
  '....OKKVVSSSSVVKKO.....',
  '....OKVSSSSSSSSVKO.....',
  '...OKVSSSSSSSSSSVKO....',
  '...OKYVSWEEWEEWSVYKO...',
  '...OKVVSweeSweeSSVVKO..',
  '...OKvVSSEEESEEESSvKO..',
  '...OKvVBSSSNSSSBvVKO...',
  '....OKvSSSMMSSSvKO.....',
  '....OKvSSSSSSSSvKO.....',
  '.....OKvSSSSSSvKO......',
  '......OKvSSSSvKO.......',
  '.......OKNNNNKO........',
  '......OKLLLLLLKO.......',
  '.....OKKKLLLLKKKO......',
  '....OKKKKLLYYLLKKKO....',
  '....OKKKKKYYKKKKKO.....',
  '.....OKKKKKKKKKKO......',
  '......OKKKKKKKKO.......',
  '.......OOOOOOOO........',
];

// LILY — Kuromaru's avatar: BLZ_pixel-style chibi (v19, 32×32) — dark cap, lavender bangs,
// pointed side-locks, yellow 4-petal flower, round face, maroon eyes w/ highlights,
// blush, WIDE TOOTHY GRIN, neck. Render with palette: BLZ.
export const LILY = [
  '................................',
  '................................',
  '..........OOOOOOOOOO............',
  '........OOKKKKKKKKKKKOO.........',
  '.......OKKKKKKKKKKKKKKOO........',
  '......OKKKKKKKKKKKKKKKKOO.......',
  '.....OKKKKKKKKKKKKKKKKKKOO......',
  '....OKKKKKKKKKKKKKKKKKKKKOO.....',
  '...OKKYyYOKKKKKKKKKKKKKKKOO.....',
  '..OKKYWYWKOKKKKKKKKKKKKKKOO.....',
  '..OKKYyYWKOKKKKKKKKKKKKKKOO.....',
  '..OKKVKKKKKKKKKKKKKKKKVKKO......',
  '..OKVVVVKKKKKKKKKKKKVVVVKO......',
  '..OKVVVVVVVVVVVVVVVVVVVVKO......',
  '..OKvVVVVVVVVVVVVVVVVVVvKO......',
  '..OKVSSSSSSSSSSSSSSSSSSVKO......',
  '..OKVSSSSSSSSSSSSSSSSSSVKO......',
  '..OKVSSWWEEEWWWWWWEEEWWSSVKO....',
  '..OKVSSWEEEEEEEEEEEEEEWSSVKO....',
  '..OKVSSSEEEEEEEEEEEEEEESSVKO....',
  '..OKVSBSSSSSSSSSSSSSSSBSSVKO....',
  '..OKVSSSSSSWWWWWWWWWWSSSSVKO....',
  '..OKVSSSSSMWWMMWWMMWWSSSSVKO....',
  '..OKVSSSSSSSMMMMMMMMSSSSSVKO....',
  '..OKvSSSSSSSSSSSSSSSSSSvKO......',
  '...OKvSSSSSSSSSSSSSSSSvKO.......',
  '....OKvSSSSSSSSSSSSSSvKO........',
  '.....OKvvSSSSSSSSSSvvKO.........',
  '......OKvvSSSSSSSSvvKO..........',
  '.......OKvvSSSSSSvvKO...........',
  '........OKvvvvvvvvKO............',
  '.........OOOOOOOOOO.............',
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
