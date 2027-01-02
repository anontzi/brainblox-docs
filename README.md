# Brainblox Docs

The documentation for [Brainblox](https://brainblox.world): the game, your post-quantum ML-DSA key, the bunker, the open relay vault and the developer tools.

**Read it:** https://docs.brainblox.world

## Sections

| Section | What's in it |
|---|---|
| Start | browser and terminal, the three brains |
| Play | world, controls, chat, Teach Q404, missions and XP, leaderboard, rewards |
| Your key | the 24 words, the PIN, one key on every device |
| Bunker | Vault, assistant, rewards wallet |
| Open relay | vaults, orders, relayers, the yard, limits, the 10 SOL bounty, SDK |
| Developers | Lean checks, CHECK terminal (coming), Minecraft, Q404, on-chain proofs, uploads, repos |
| About | roadmap, changelog, security, contribute |

The Billboards page (`docs/billboards.md`) is in English only.

## Languages

English, Français, Русский, 中文, Español and Bahasa Melayu. Pick one with the flag button at the top right; it opens the same page in that language. English pages are in `docs/`, the others in `docs/fr/`, `docs/ru/`, `docs/zh/`, `docs/es/` and `docs/ms/`. Menu and sidebar labels are in `docs/.vitepress/i18n.ts`.

## Run it locally

```sh
npm install
npm run docs:dev      # http://localhost:5173/
npm run docs:build    # writes docs/.vitepress/dist
```

Built with [VitePress](https://vitepress.dev). Pages are Markdown files in `docs/`; images in `docs/public/img`. Every push to `main` is built and published to GitHub Pages by `.github/workflows/deploy.yml`.

## Contributing

Every page ends with **Edit this page** (opens a pull request in GitHub's editor, no git needed) and **Report an issue** (a form with the page and language filled in). See [CONTRIBUTING.md](CONTRIBUTING.md) for the rules and what stays in English in every language.

## License

Apache-2.0
