# Brainblox Docs

The documentation for [Brainblox](https://brainblox.world): the game, your post-quantum ML-DSA key, the bunker, the open relay vault and the developer tools.

**Read it:** https://anontzi.github.io/brainblox-docs/

## Sections

| Section | What's in it |
|---|---|
| Start | browser and terminal, the three brains |
| Play | world, controls, chat, Teach Q404, missions and XP, leaderboard, rewards |
| Your key | the 24 words, the PIN, one key on every device |
| Bunker | Assistant, swaps, outbox, rewards wallet |
| Open relay | vaults, orders, relayers, the board, limits, SDK (devnet) |
| Developers | Lean checks, CHECK terminal (coming), Minecraft, Q404, on-chain proofs, uploads, repos |
| About | roadmap, changelog, security |

## Run it locally

```sh
npm install
npm run docs:dev      # http://localhost:5173/brainblox-docs/
npm run docs:build    # writes docs/.vitepress/dist
```

Built with [VitePress](https://vitepress.dev). Pages are Markdown files in `docs/`; images in `docs/public/img`. Every push to `main` is built and published to GitHub Pages by `.github/workflows/deploy.yml`.

## Contributing

Every page has "Suggest an edit on GitHub". Fixes and clearer wording are welcome.

## License

Apache-2.0
