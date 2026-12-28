// Everything the cards say lives here. Edit, then run `node scripts/build.mjs preview`.
// Pixel-font fields (title, screen, tab labels) only support A-Z, a-z, 0-9 and simple punctuation.

export const profile = {
  user: 'AkiKuromaru',
  title: 'Kuromaru',
  tagline: 'systems & Thai UX',

  links: [
    { id: 'line', label: 'LINE', sub: 'chat with me', icon: 'line', href: 'https://line.me' },
    { id: 'mail', label: 'EMAIL', sub: 'kuromaru@example.com', icon: 'mail', href: 'mailto:kuromaru@example.com' },
    { id: 'repos', label: 'REPOS', sub: '@AkiKuromaru', icon: 'cat', href: 'https://github.com/AkiKuromaru?tab=repositories' },
  ],

  status: {
    name: 'Kuromaru',
    home: 'BANGKOK',
    rows: [
      ['CLASS', 'systems builder ✦ Thai UX'],
      ['BASE', 'Bangkok, Thailand'],
      ['FOCUS', 'SAP · LINE bots · voice AI'],
    ],
    // LV = shipped production builds. XP = contributions this calendar year toward the goal.
    level: 6,
    xpGoal: 1000,
    inventory: [
      { id: 'ts', label: 'typescript', bg: '#3178c6', fg: '#ffffff', text: 'TS' },
      { id: 'ng', label: 'angular', bg: '#dd0031', fg: '#ffffff', text: 'NG' },
      { id: 'pg', label: 'postgresql', bg: '#336791', fg: '#ffffff', text: 'PG' },
      { id: 'py', label: 'python', bg: '#3776ab', fg: '#ffd43b', text: 'PY' },
      { id: 'next', label: 'next.js', bg: '#000000', fg: '#ffffff', text: 'N', round: true },
      { id: 'ln', label: 'line liff', bg: '#06c755', fg: '#ffffff', text: 'LN' },
    ],
  },

  quests: {
    more: '+ more in the garden',
    href: 'https://github.com/AkiKuromaru?tab=repositories',
    items: [
      { screen: 'AMT', year: '2026', badge: 'LIVE', name: 'Ample Sales Bot', desc: ['line sales q&a bot,', 'voice talk-view + goal cards'], where: 'Line_AI_Chat', chips: ['Python', 'LINE', 'LIFF'] },
      { screen: 'BORR', year: '2026', badge: 'SHIPPED', name: 'Borrow-SA', desc: ['equipment borrow+return,', 'WEB office staff login'], where: 'Borrow_EQ', chips: ['Angular', 'Express', 'PG'] },
      { screen: 'CMPL', year: '2026', badge: 'SHIPPED', name: 'Complaint', desc: ['complaints audit trail,', 'rbac + watchdog alerts'], where: 'Complaint', chips: ['Node', 'PostgreSQL', 'S3'] },
      { screen: 'STCK', year: '2026', badge: 'SHIPPED', name: 'Stock-EQ', desc: ['equipment registry,', 'audit log + watchdog'], where: 'Stock-EQ', chips: ['Node', 'PostgreSQL', 'S3'] },
    ],
  },

  sideQuests: [
    { icon: 'cat', title: 'PASTEL PURPLE', sub: 'rebranding everything lilac' },
    { icon: 'tv', title: 'SAP DECKS', sub: 'slides · system blueprints' },
    { icon: 'pin', title: 'REPAIR KB', sub: 'ice cream machine fixes' },
  ],

  saveFile: [
    { value: '160', sub: 'e2e tests green', icon: 'trophy' },
    { value: '813', sub: 'amt suite tests', icon: 'heart' },
    { value: '6', sub: 'shipped builds', icon: 'star' },
    { live: 'repos', value: '21', sub: 'repos planted', icon: 'play' },
  ],

  footer: {
    title: 'the garden remembers you ~',
    quote: '"I\'ll take you home. I promise."',
  },
};
