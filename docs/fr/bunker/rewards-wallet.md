# Wallet de récompenses

<p class="sub">Liez à votre clé ML-DSA l'adresse publique du wallet Solana qui détient vos $BBLX. Un memo, aucune connexion de wallet.</p>

<Fig src="/img/rewards-bind.webp" caption="L'onglet Rewards wallet." small />

<div class="steps">

### L'ouvrir
L'onglet **Rewards wallet** sur la page et l'app du bunker, ou le bouton dans le terminal Rewards du jeu.

### Coller l'adresse de votre wallet
L'adresse publique du wallet Solana qui détient vos $BBLX, puis cochez "I understand this is for good".

### Lier pour toujours
Vous devez être en ligne. Le lien est un memo, `brainblox bind | wallet <address> | ML-DSA-44`, signé avec votre clé ML-DSA et envoyé sur Solana Edgenet.

</div>

Les récompenses ne vont jamais qu'à l'adresse liée : lier l'adresse de quelqu'un d'autre ne rapporte rien. Le premier lien d'une clé compte, et un wallet appartient à la première clé qui l'a lié.

::: info Quelqu'un a lié votre wallet avant vous ?
Envoyez 0 SOL de ce wallet vers lui-même sur Solana mainnet avec le memo `brainblox bind <your ML-DSA address>`. Cela prouve que le wallet est à vous, et le script de récompenses en tient compte.
:::

Comment les récompenses sont calculées : [Récompenses](../play/rewards).
