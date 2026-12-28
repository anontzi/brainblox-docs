# Récompenses

<p class="sub">Liez à votre clé ML-DSA le wallet Solana qui détient vos $BBLX. Des snapshots de ce que vous détenez sont pris toutes les 4 heures, à des moments aléatoires.</p>

::: warning Un test
L'XP est déclarée par chacun, les règles peuvent changer et rien n'est promis. Le premier paiement viendra après l'annonce des règles finales sur X.
:::

## Lier un wallet

Dans le bunker (l'onglet **Rewards wallet** sur la page et l'app du bunker, ou le bouton dans le terminal Rewards du jeu), collez l'adresse publique du wallet Solana qui détient vos $BBLX et cochez "I understand this is for good". Pas de connexion de wallet et rien à signer dans le wallet : le lien est un memo signé avec votre clé ML-DSA sur Solana Edgenet. Voir [Wallet de récompenses](../bunker/rewards-wallet).

Le premier lien d'une clé compte, et un wallet appartient à la première clé qui l'a lié.

## Comment les récompenses sont calculées

- Un snapshot des $BBLX détenus par chaque wallet lié est pris à un moment aléatoire toutes les 4 heures, puis publié dans le repo du jeu pour que chacun puisse vérifier.
- Quand le pool est rempli, il est réparti sur toute la période depuis le dernier remplissage : **score = √(XP synchronisée depuis le dernier remplissage) × √(moyenne des $BBLX détenus sur ces snapshots)**. Il faut jouer et détenir.
- Chaque récompense est arrondie vers le bas au lamport entier : un remplissage ne paie jamais plus que le pool. Cette règle est [prouvée en Lean](../developers/lean).
- Vendre arrête ce qui vient ensuite mais garde ce qui a été gagné. Rien n'expire.
- Les récompenses vont directement au wallet lié ; il n'y a rien à réclamer.
