# Contribuer

<p class="sub">Cette documentation est ouverte. Tout le monde peut corriger une erreur, mettre à jour une info périmée ou améliorer une traduction.</p>

En bas de chaque page, il y a deux boutons.

<div class="cards">
  <div class="card"><span class="tag">pull request</span><b>✏️ Modifier cette page</b><span class="d">Corrigez-la vous-même. GitHub ouvre le fichier de la page dans son éditeur et crée pour vous une copie de la documentation dans votre compte. Modifiez le texte, appuyez sur <b>Propose changes</b>, puis <b>Create pull request</b>. Nous la relisons et la fusionnons, et le site se met à jour tout seul.</span></div>
  <div class="card"><span class="tag">issue</span><b>🐞 Signaler un problème</b><span class="d">Dites-nous ce qui est faux ou manque. Un formulaire s'ouvre avec la page et la langue déjà remplies ; décrivez ce que vous avez vu et nous corrigeons.</span></div>
</div>

Il vous faut un compte GitHub gratuit pour les deux. Pas besoin de git ni de rien installer.

## Ce qui fait un bon changement

- **Un sujet par changement.** Une faute corrigée et une nouvelle section, ce sont deux pull requests.
- **Les faits doivent correspondre au code.** Liez le fichier, le commit ou la transaction qui le montre.
- **Restez simple.** Des phrases courtes, pas de hype.

## Traductions

La documentation existe en English, Français, Русский, 中文, Español et Bahasa Melayu. Chaque langue a son propre dossier : `docs/fr/`, `docs/ru/`, `docs/zh/`, `docs/es/`, `docs/ms/` ; l'anglais est à la racine de `docs/`.

Gardez ceci en anglais dans toutes les langues, car c'est ainsi qu'ils apparaissent dans le jeu et dans le code :

| À garder | Exemples |
|---|---|
| Termes techniques | vault, relayer, open relay, swap, wallet, order, outbox, yard, bunker, seed, PIN, XP, leaderboard |
| Noms | Brainblox, Q404, Lite, Core, ML-DSA-44, Solana, Edgenet, devnet, mainnet |
| Code | commandes, noms de fichiers, noms de fonctions, adresses de programmes, noms d'erreurs |
| Texte du jeu | boutons et messages que vous voyez dans le jeu, comme **Run in this browser** |

Traduisez tout le reste, y compris les légendes des images. Quand la page anglaise change, les autres langues sont mises à jour dans le même changement.

Vous voulez une nouvelle langue ? Ouvrez une issue et choisissez **Translation**.

## Changements plus importants

Pour essayer le site sur votre ordinateur :

```sh
git clone https://github.com/anontzi/brainblox-docs
cd brainblox-docs && npm install
npm run docs:dev
```

Puis ouvrez l'adresse affichée. Les pages sont des fichiers Markdown dans `docs/`, les images dans `docs/public/img`.
