import { defineConfig, type DefaultTheme } from 'vitepress'
import { LANGS, T, type Lang } from './i18n'

// One sidebar with every section on every page, like GitBook; badges are styled by the theme.
function sidebar(lang: Lang): DefaultTheme.SidebarItem[] {
  const t = T[lang]
  const p = LANGS.find(l => l.code === lang)!.prefix
  const b = (text: string, kind: 'new' | 'devnet' | 'soon') => `${text} <span class="sb ${kind}">${t.badge[kind]}</span>`
  const items = (base: string, labels: string[], paths: string[], badges: Record<number, 'new' | 'devnet' | 'soon'> = {}) =>
    labels.map((text, i) => ({ text: badges[i] ? b(text, badges[i]) : text, link: p + base + paths[i] }))
  return [
    { text: t.groups[0], items: items('start/', t.start, ['', 'browser', 'terminal', 'brains']) },
    { text: t.groups[1], items: items('play/', t.play, ['world', 'controls', 'chat', 'teach-q404', 'missions-xp', 'leaderboard', 'rewards'], { 3: 'new' }) },
    { text: t.groups[2], items: items('key/', t.key, ['', 'pin', 'same-key']) },
    { text: t.groups[3], items: items('bunker/', t.bunker, ['', 'vault', 'assistant', 'rewards-wallet'], { 1: 'new' }) },
    { text: t.groups[4], items: items('openrelay/', t.openrelay, ['', 'vaults', 'orders', 'relayer', 'run-relayer', 'yard', 'limits', 'bounty', 'sdk', 'exit']) },
    { text: 'Vault v3', items: [{ text: b('Terminal tool', 'new'), link: '/vault/terminal' }] },
    { text: 'Billboards', items: [{ text: b('Rent a spot', 'new'), link: '/billboards' }] },
    { text: t.groups[5], items: items('developers/', t.developers, ['lean', 'check-terminal', 'minecraft', 'q404', 'on-chain', 'upload', 'repos'], { 1: 'soon' }) },
    { text: t.groups[6], items: items('about/', t.about, ['roadmap', 'changelog', 'security', 'contribute']) },
  ].map(g => ({ ...g, collapsed: false }))
}

function theme(lang: Lang): DefaultTheme.Config {
  const t = T[lang]
  const p = LANGS.find(l => l.code === lang)!.prefix
  return {
    nav: [
      { text: t.nav[0], link: p + 'start/', activeMatch: `^${p}(start|play|key|bunker)/` },
      { text: t.nav[1], link: p + 'openrelay/', activeMatch: `^${p}openrelay/` },
      { text: t.nav[2], link: p + 'developers/lean', activeMatch: `^${p}(developers|about)/` },
      { text: t.nav[3], link: 'https://brainblox.world/play.html' },
    ],
    sidebar: sidebar(lang),
    outline: { level: [2, 3], label: t.outline },
    lastUpdated: { text: t.updated, formatOptions: { dateStyle: 'medium' } },
    docFooter: { prev: t.prev, next: t.next },
    sidebarMenuLabel: t.menu,
    returnToTopLabel: t.top,
    footer: {
      message: t.footer,
      copyright: 'Apache-2.0 · <a href="https://brainblox.world">brainblox.world</a> · <a href="https://github.com/anontzi">GitHub</a> · <a href="https://x.com/brainbloxsol">X</a>',
    },
  }
}

export default defineConfig({
  title: 'Brainblox Docs',
  sitemap: { hostname: 'https://docs.brainblox.world' },
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  appearance: false,
  markdown: { theme: 'github-light' },
  head: [
    ['link', { rel: 'icon', href: '/img/favicon.svg', type: 'image/svg+xml' }],
    ['meta', { property: 'og:image', content: 'https://docs.brainblox.world/img/whats-next.webp' }],
  ],
  locales: Object.fromEntries(LANGS.map(l => [
    l.code === 'en' ? 'root' : l.code,
    { label: l.label, lang: l.html, link: l.prefix, description: T[l.code].description, themeConfig: theme(l.code) },
  ])),
  themeConfig: {
    logo: '/img/favicon.svg',
    siteTitle: 'Brainblox',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/anontzi/brainblox' },
      { icon: 'x', link: 'https://x.com/brainbloxsol' },
    ],
    search: {
      provider: 'local',
      options: {
        locales: Object.fromEntries(LANGS.filter(l => l.code !== 'en').map(l => [l.code, {
          translations: { button: { buttonText: T[l.code].search, buttonAriaLabel: T[l.code].search }, modal: { noResultsText: T[l.code].noResults } },
        }])),
      },
    },
  },
})
