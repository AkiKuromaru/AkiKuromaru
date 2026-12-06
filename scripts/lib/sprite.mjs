import { C } from './ui.mjs';

// Pixel art as character maps: one char per pixel, '.' is transparent.
const BASE = { K: C.ink, E: C.ink, S: C.ink, W: '#ffffff', P: '#f7a8b8', p: '#d9677d', H: '#f4d58d', B: '#ff8fa3', Y: C.yellow, O: C.orange, G: '#b9a7b3', T: '#ff9a76', C: '#7ee0d6', L: '#06c755' };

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

// MINI-LILY — chibi version for the train windows (bigger head, sparkly eyes,
// little hands on the sill, crown garland, zigzag braid w/ pink tip).
// Render with palette: {V:'#cbb9ec', v:'#a68fd0', b:'#b9a3dd', S:'#ffe2d1', E:'#c86aa8'}
export const MINI = [
  '....W.W.W.....',
  '...WPWPWPWPW..',
  '..vvvvvvvvvv..',
  '.VVVVVVVVVVVV.',
  '.VVSSSSSSSSVV.',
  '.VVSWESWESSVV.',
  '.VVSEESEESSVV.',
  '.vVPSSppSSPvV.',
  '.vvSSSSSSSSvb.',
  '..vSSSSSSSvb..',
  '...KSKYKSK.b..',
  '...KWKKKWK.P..',
];

// LILY — Kuromaru's avatar: the Wuthering Waves perfumer-medic (lavender hair,
// flower crown, side braid w/ lilies + pink tips, frill collar, gold star).
// Use with palette: {V:'#cbb9ec', v:'#a68fd0', b:'#b9a3dd', S:'#ffe2d1', E:'#c86aa8'}
export const LILY = [
  '...WWW....WWW...WWW.....',
  '..WWPPWW.WWPPWWWWPPWW...',
  '...vvvvvvvvvvvvvvvvvv...',
  '..VVVVWVVVVVVVVVVVVVVV..',
  '..VVVVVVVVVVVVVVVVVVVVC.',
  '.VVVVVVVVVVVVVVVVVVVVC.C',
  'B.BVVVVVVVVVVVVVVVVVVVC.',
  '.P.SSSSSSSSSSSSSSVVV...C',
  '.VVSSEWSSSSSEWSS.VVV....',
  '.VVSSEESSSSSEESS.VVV....',
  '.vVPSSSSSSSSSSSSPVbb....',
  '.vvSSSSSSppSSSS..Vbb....',
  '..vVSSSSSSSSSSSSVv.bW...',
  '...vVSSSSSSVv......Yb...',
  '....KWWWWWWWWWWWWK......',
  '...KWvWvWvWvWvWvWK.bb...',
  '...KWKKKKKKYKKKKWK.b....',
  '...KWKKKKKYYYKKWK..b....',
  '...KWKKKKKKYKKKKWKWb....',
  '...KWWKKKKKKKKKWWK.bb...',
  '...KWWWKKKKKKKKWWWPP....',
  '....WWWWWWWWWWWWWW......',
  '.................PPP....',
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
