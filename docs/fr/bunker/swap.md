# Swap

<p class="sub">Construisez un order hors ligne, signez-le avec votre clé ML-DSA, envoyez-le en ligne, puis déposez depuis n'importe quel wallet. Brainblox ne prend aucun fee.</p>

## Actifs

Le coin natif de chaque chaîne et ses principaux stablecoins, tels que listés par NEAR Intents 1Click :

| Chaîne | Actifs |
|---|---|
| Solana | SOL, USDC, USDT |
| Ethereum | ETH, USDC, USDT |
| Base | ETH, USDC |
| BNB Chain | BNB, USDC, USDT |
| Robinhood Chain | ETH, USDG, USDe |

## Étapes

<div class="steps">

### Se connecter et passer hors ligne
Connectez-vous avec la même clé ML-DSA-44 que dans le jeu, puis coupez internet. Tant que vous êtes en ligne, le formulaire est verrouillé.

### Remplir et signer
Choisissez la chaîne et le token de départ et d'arrivée, le montant, le destinataire et l'adresse de remboursement, puis signez avec votre PIN.

<Fig src="/img/gate-offline.webp" caption="Hors ligne : construire et signer l'order." />

### Activer internet pour synchroniser
Un memo `bbx swap v1 <sha256 of the order>` part sur Solana Edgenet, signé avec votre clé. Le relayer de swap vérifie ce memo (signataire et sha256), puis demande à 1Click un devis avec une adresse de dépôt.

### Déposer, puis repasser hors ligne
Envoyez le montant exact à l'adresse de dépôt depuis n'importe quel wallet ou exchange (un téléphone peut scanner le QR). 1Click fait le swap et livre au destinataire, ou rembourse à l'adresse de remboursement. Une fois le dépôt vu, vous pouvez couper internet.

</div>

::: tip Personne ne détient vos coins
Ni le jeu ni le relayer de swap ne détiennent jamais vos coins. Seul le fee de 1Click s'applique.
:::
