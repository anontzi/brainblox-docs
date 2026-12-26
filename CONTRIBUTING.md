# Contributing to the Brainblox docs

Thanks for helping. Every page has two buttons at the bottom:

- **Edit this page** opens the page's file in GitHub's editor. GitHub makes a copy (a fork) in your account for you; change the text, press **Propose changes**, then **Create pull request**. No git needed.
- **Report an issue** opens a form with the page and language filled in.

## Rules

- One topic per pull request.
- Facts must match the code: link the file, commit or transaction.
- Short, plain sentences.

## Translations

Languages: English (`docs/`), Français (`docs/fr/`), Русский (`docs/ru/`), 中文 (`docs/zh/`), Español (`docs/es/`), Bahasa Melayu (`docs/ms/`). Labels for the menu and sidebar are in `docs/.vitepress/i18n.ts`.

Keep in English everywhere: technical terms (vault, relayer, open relay, swap, wallet, order, outbox, bunker, seed, PIN, XP, leaderboard), names (Brainblox, Q404, ML-DSA-44, Solana, Edgenet), code, commands, addresses, and text shown in the game. When an English page changes, update the other languages in the same pull request.

## Run locally

```sh
npm install
npm run docs:dev
```
