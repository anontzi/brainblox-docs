# Teach Q404

<p class="sub">Aidez à entraîner la prochaine version de notre modèle : écrivez des orders de swap comme vous les diriez, dans n'importe quelle langue, et corrigez les erreurs de Q404. 5 XP chacun.</p>

<Fig src="/video/teach-q404.mp4" poster="/img/teach-read.webp" video caption="Teach Q404, en ligne dans le jeu : appuyez sur Y." />

## Où

- Dans le jeu : appuyez sur **Y**, ou **Teach Q404 (Y)** sous les tâches.
- Sur la page et l'app du bunker : l'onglet **Teach Q404**.

## Comment

<div class="steps">

### Écrire un order à votre façon
L'argot, les fautes de frappe et toutes les langues sont les bienvenus : `swpa ne kee 0.2 sol naar usdc aub`, `échange 0,5 sol en usdc stp`, `tausche 10 usdc gegen eth auf base`.

### Vérifier ce que Q404 a lu
Q404-0.1 le lit sur votre appareil. Appuyez sur **✓ Q404 got it right**, ou corrigez les tokens ou les chaînes (ou cochez *This is not a swap order*) et appuyez sur **Save my fix**.

<Fig src="/img/teach-read.webp" caption="Q404 lit la phrase ; vous confirmez ou corrigez." />

### Envoyer
Les exemples restent dans votre navigateur jusqu'à ce que vous appuyiez sur **Send**. Chacun part alors sur Solana Edgenet en memo signé ML-DSA (`brainblox teach v1 | {…}`) sur un board Teach dédié.

</div>

## Règles

- On enseigne **seulement la langue** : ce qu'est un message et quels tokens et chaînes il cite. Les montants ne sont jamais enseignés par les joueurs, personne ne peut donc apprendre à Q404 que "0.2" veut dire 20. Chaque order est toujours affiché en entier et signé avec votre PIN avant que quoi que ce soit ne bouge.
- Les adresses de wallet dans une phrase sont remplacées par `<address>` avant tout enregistrement.
- 140 caractères maximum, une vraie phrase, pas deux fois la même phrase, 30 exemples par jour.

## Ce que deviennent vos exemples

Chaque nouvelle version de Q404 sort avec tout son dataset d'entraînement sur Solana mainnet, pour que chacun puisse vérifier ce qu'il a appris. Un outil lit chaque memo teach sur Edgenet, applique les mêmes règles et écrit le dataset avec un manifest (sha256 et racine de Merkle de ses lignes) ; chaque joueur peut obtenir la preuve que son exemple y figure.

::: tip Réinitialisation d'Edgenet
Chaque exemple reste aussi gardé dans votre navigateur. Si le dernier envoyé a disparu de la chaîne, le panneau le dit et **Send** les remet tous.
:::
