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
      ['BASE', 'Bangkok, Thailand · APF'],
      ['FOCUS', 'SAP · LINE bots · web apps'],
    ],
    // LV = shipped production builds. XP = contributions this calendar year toward the goal.
    level: 5,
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
    more: '+ more in the shipyard',
    href: 'https://github.com/AkiKuromaru?tab=repositories',
    items: [
      { screen: 'AMT', year: '2026', badge: 'LIVE', name: 'Ample Sales Bot', desc: ['line sales q&a bot,', 'rights wall + audit'], where: 'Line_AI_Chat', chips: ['Python', 'LINE', 'LIFF'] },
      { screen: 'BORR', year: '2026', badge: 'SHIPPED', name: 'Borrow-SA', desc: ['equipment borrow+return,', 'HR-synced fail-closed'], where: 'Borrow_EQ_APF', chips: ['Angular', 'Express', 'PG'] },
      { screen: 'STCK', year: '2026', badge: 'SHIPPED', name: 'Stock-EQ', desc: ['equipment registry,', 'audit log + watchdog'], where: 'Stock-EQ', chips: ['Node', 'PostgreSQL', 'S3'] },
      { screen: 'KHUI', year: '2026', badge: 'FRESH', name: 'Khui AI Replica', desc: ['thai character chat,', 'purple pastel rebrand'], where: 'Khui-Chat', chips: ['Next.js', 'Prisma', 'Qwen'] },
    ],
  },

  sideQuests: [
    { icon: 'cat', title: 'PASTEL PURPLE', sub: 'rebranding everything lilac' },
    { icon: 'tv', title: 'SAP DECKS', sub: 'weekly reports & slides' },
    { icon: 'pin', title: 'REPAIR KB', sub: 'ice cream machine fixes' },
  ],

  saveFile: [
    { value: '160', sub: 'e2e tests green', icon: 'trophy' },
    { value: '719', sub: 'amt suite tests', icon: 'heart' },
    { value: '5', sub: 'shipped builds', icon: 'star' },
    { value: '17', sub: 'repos in shipyard', icon: 'play' },
  ],

  footer: {
    title: 'thanks for stopping by ~',
    quote: '"I\'ll take you home. I promise."',
  },
};
