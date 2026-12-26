# Contribute

<p class="sub">These docs are open. Anyone can fix a mistake, update an old fact or improve a translation.</p>

At the bottom of every page there are two buttons.

<div class="cards">
  <div class="card"><span class="tag">pull request</span><b>✏️ Edit this page</b><span class="d">Fix it yourself. GitHub opens the page's file in its editor and makes a copy of the docs in your account for you. Change the text, press <b>Propose changes</b>, then <b>Create pull request</b>. We review it and merge it, and the site updates by itself.</span></div>
  <div class="card"><span class="tag">issue</span><b>🐞 Report an issue</b><span class="d">Tell us what is wrong or missing. A form opens with the page and language already filled in; write what you saw and we fix it.</span></div>
</div>

You need a free GitHub account for both. You do not need git or anything installed.

## What makes a good change

- **One topic per change.** A typo fix and a new section are two pull requests.
- **Facts must match the code.** Link the file, commit or transaction that shows it.
- **Keep it plain.** Short sentences, no hype.

## Translations

The docs are in English, Français, Русский, 中文, Español and Bahasa Melayu. Each language has its own folder: `docs/fr/`, `docs/ru/`, `docs/zh/`, `docs/es/`, `docs/ms/`; English is at the top of `docs/`.

Keep these in English in every language, because that is how they appear in the game and in the code:

| Keep | Examples |
|---|---|
| Technical terms | vault, relayer, open relay, swap, wallet, order, outbox, yard, bunker, seed, PIN, XP, leaderboard |
| Names | Brainblox, Q404, Lite, Core, ML-DSA-44, Solana, Edgenet, devnet, mainnet |
| Code | commands, file names, function names, program addresses, error names |
| Game text | buttons and messages you see in the game, such as **Run in this browser** |

Translate everything else, including image captions. When the English page changes, the other languages are updated in the same change.

Want a new language? Open an issue and choose **Translation**.

## Bigger changes

To try the site on your computer:

```sh
git clone https://github.com/anontzi/brainblox-docs
cd brainblox-docs && npm install
npm run docs:dev
```

Then open the address it prints. Pages are Markdown files in `docs/`, pictures are in `docs/public/img`.
