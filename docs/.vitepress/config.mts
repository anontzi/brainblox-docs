import { defineConfig } from 'vitepress'

// Sidebar badges: <span class="sb new">New</span> etc. are rendered by the theme's CSS.
const badge = (text: string, kind: string) => `${text} <span class="sb ${kind}">${kind === 'devnet' ? 'Devnet' : kind === 'soon' ? 'Coming' : 'New'}</span>`

const guide = [
  {
    text: 'Start',
    items: [
      { text: 'What is Brainblox', link: '/start/' },
      { text: 'Play in the browser', link: '/start/browser' },
      { text: 'Play from the terminal', link: '/start/terminal' },
      { text: 'The three brains', link: '/start/brains' },
    ],
  },
  {
    text: 'Play',
    items: [
      { text: 'The world', link: '/play/world' },
      { text: 'Controls', link: '/play/controls' },
      { text: 'Chat with the AI', link: '/play/chat' },
      { text: badge('Teach Q404', 'new'), link: '/play/teach-q404' },
      { text: 'Missions and XP', link: '/play/missions-xp' },
      { text: 'Leaderboard', link: '/play/leaderboard' },
      { text: 'Rewards', link: '/play/rewards' },
    ],
  },
  {
    text: 'Your key',
    items: [
      { text: 'ML-DSA-44 key and 24 words', link: '/key/' },
      { text: 'PIN', link: '/key/pin' },
      { text: 'Same key everywhere', link: '/key/same-key' },
    ],
  },
  {
    text: 'Bunker',
    items: [
      { text: 'Bunker page and app', link: '/bunker/' },
      { text: 'Assistant', link: '/bunker/assistant' },
      { text: 'Swap', link: '/bunker/swap' },
      { text: 'Outbox', link: '/bunker/outbox' },
      { text: 'Rewards wallet', link: '/bunker/rewards-wallet' },
    ],
  },
]

const openrelay = [
  {
    text: 'Open relay',
    items: [
      { text: badge('How it works', 'devnet'), link: '/openrelay/' },
      { text: 'Vaults', link: '/openrelay/vaults' },
      { text: 'Orders', link: '/openrelay/orders' },
      { text: 'Official relayer', link: '/openrelay/relayer' },
      { text: 'Open relay board and page', link: '/openrelay/board' },
      { text: 'Limits and safety', link: '/openrelay/limits' },
      { text: 'SDK', link: '/openrelay/sdk' },
    ],
  },
]

const developers = [
  {
    text: 'Developers',
    items: [
      { text: 'Lean checks', link: '/developers/lean' },
      { text: badge('CHECK terminal', 'soon'), link: '/developers/check-terminal' },
      { text: 'Brainblox in Minecraft', link: '/developers/minecraft' },
      { text: 'Q404 on npm and Hugging Face', link: '/developers/q404' },
      { text: 'On-chain proofs', link: '/developers/on-chain' },
      { text: 'Upload a model', link: '/developers/upload' },
      { text: 'All repos', link: '/developers/repos' },
    ],
  },
  {
    text: 'About',
    items: [
      { text: 'Roadmap', link: '/about/roadmap' },
      { text: 'Changelog', link: '/about/changelog' },
      { text: 'Security', link: '/about/security' },
    ],
  },
]

export default defineConfig({
  title: 'Brainblox Docs',
  description: 'Brainblox documentation: play, your ML-DSA key, the bunker, the open relay vault and developer tools.',
  base: '/brainblox-docs/',
  cleanUrls: true,
  lastUpdated: true,
  appearance: false,
  markdown: { theme: 'github-light' },
  head: [
    ['link', { rel: 'icon', href: '/brainblox-docs/img/favicon.svg', type: 'image/svg+xml' }],
    ['meta', { property: 'og:image', content: 'https://anontzi.github.io/brainblox-docs/img/whats-next.webp' }],
  ],
  themeConfig: {
    logo: '/img/favicon.svg',
    siteTitle: 'Brainblox',
    nav: [
      { text: 'Guide', link: '/start/', activeMatch: '^/(start|play|key|bunker)/' },
      { text: 'Open relay', link: '/openrelay/', activeMatch: '^/openrelay/' },
      { text: 'Developers', link: '/developers/lean', activeMatch: '^/(developers|about)/' },
      { text: 'Play', link: 'https://brainblox.world/play.html' },
    ],
    // One sidebar with every section on every page, like GitBook; sections fold.
    sidebar: [...guide, ...openrelay, ...developers].map(g => ({ ...g, collapsed: false })),
    socialLinks: [
      { icon: 'github', link: 'https://github.com/anontzi/brainblox' },
      { icon: 'x', link: 'https://x.com/brainbloxsol' },
    ],
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    editLink: { pattern: 'https://github.com/anontzi/brainblox-docs/edit/main/docs/:path', text: 'Suggest an edit on GitHub' },
    lastUpdated: { text: 'Last updated', formatOptions: { dateStyle: 'medium' } },
    docFooter: { prev: 'Previous', next: 'Next' },
    footer: {
      message: 'On Solana mainnet, devnet and Edgenet. Devnet and Edgenet are test networks that can be reset.',
      copyright: 'Apache-2.0 · <a href="https://brainblox.world">brainblox.world</a> · <a href="https://github.com/anontzi">GitHub</a> · <a href="https://x.com/brainbloxsol">X</a>',
    },
  },
})
