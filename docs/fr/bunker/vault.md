# Vault sur mainnet

<p class="sub">Votre BloxVault sur Solana mainnet, étape par étape : le créer, le remplir, envoyer, swap et le fermer. Chaque order est signé hors ligne avec votre clé ML-DSA-44, et seule cette clé peut déplacer le vault.</p>

## Avant de commencer

- Ouvrez [brainblox.world/bunker](https://brainblox.world/bunker) et connectez-vous avec votre PIN. C'est la même clé ML-DSA-44 que dans le jeu : une clé, un vault.
- Appuyez sur **Vault** en haut à droite. Le menu **Network** à côté indique **Mainnet**. Choisissez Devnet pour tout essayer d'abord avec des SOL de test.
- Ayez un wallet avec un peu de SOL et au moins 690 $BBLX.

## Créer votre vault

<div class="steps">

### Envoyez des SOL à l'adresse de votre vault
Le Vault affiche l'adresse de votre vault et un QR code. Envoyez-y au moins **0.069 SOL** depuis n'importe quel wallet. Environ **0.053 SOL** devient le dépôt de rent du vault (voir [pourquoi un rent](#pourquoi-un-depot-de-rent)) ; il vous est rendu à la fermeture.

<Fig src="/img/vault-make.webp" caption="L'adresse de votre vault et le montant à envoyer." />

### Activez
Dès que l'adresse contient assez, appuyez sur **Activate my vault**. Votre clé publique ML-DSA est verrouillée dans le vault, pour toujours. Notre relayer paie les frais de transaction : vous n'avez besoin de rien d'autre.

<Fig src="/img/vault-activate.webp" caption="Prêt à activer." />

### Ajoutez des $BBLX pour les burns
Envoyez au moins **690 $BBLX** à la **même adresse de vault** (votre wallet les met de lui-même dans le compte $BBLX du vault). Chaque order brûle 69 $BBLX, donc 690 suffisent pour 10 orders. Le Vault vous prévient quand il reste 3 orders ou moins, et Send attend que vous rechargiez.

<Fig src="/img/vault-open.webp" caption="Un vault ouvert : SOL utilisables, USDC et $BBLX." />

</div>

SOL, USDC et $BBLX vont tous à la même adresse de vault. Envoyez depuis un wallet : certains exchanges n'envoient pas vers des adresses de programme.

## Swap

<div class="steps">

### Choisissez ce qui entre et ce qui sort
Appuyez sur **Swap**. Choisissez SOL ou USDC et le montant, puis le token voulu et sa destination. SOL ⇄ USDC peut aller dans votre vault ou vers n'importe quelle adresse ; SOL ou USDC vers un autre token va directement à une adresse.

### Obtenez le prix
**Get the price** interroge Jupiter. Le slippage est réglé pour vous, 3 % au maximum. L'order fixe le minimum que vous recevez : si le prix le dépasse, le swap ne s'exécute pas et rien ne quitte votre vault. Si Jupiter n'a pas de route de l'USDC vers le token choisi (USDC vers $BBLX, qui ne s'échange que contre du SOL), le bunker vous le dit : faites d'abord un swap USDC → SOL, puis SOL → ce token.

<Fig src="/img/vault-swap-price.webp" caption="Le prix de Jupiter, le minimum reçu et les frais." />

### Passez hors ligne et signez avec votre PIN
Coupez internet (Wi-Fi coupé ou mode avion) et signez. Votre clé ne touche jamais le réseau.

<Fig src="/img/vault-swap-pin.webp" caption="Signature hors ligne." />

### De retour en ligne : postez-le dans le yard
Rallumez internet et appuyez sur **Post to the yard**. L'order part dans le yard open relay sur Solana Edgenet, signé avec la même clé. N'importe qui peut l'exécuter sur la [page open relay](https://brainblox.world/openrelay) et gagner ses frais ; si personne ne le fait en 120 secondes, notre relayer s'en charge. Un order de swap expire 10 minutes après la signature. Si Edgenet est occupé, le bunker réessaie tout seul plusieurs fois ; s'il n'y arrive toujours pas, appuyez de nouveau sur **Post to the yard** un peu plus tard. Votre ordre reste signé, et le publier deux fois est sans risque.

<Fig src="/img/vault-yard.webp" caption="Dans le yard : tout le monde peut l'exécuter." />

</div>

<Fig src="/img/vault-swapped.webp" caption="Terminé : les USDC sont dans le vault." />

## Envoyer

**Send**, puis SOL ou USDC, une adresse et un montant. Signez hors ligne avec votre PIN, puis postez dans le yard, comme pour un swap. Un order d'envoi ou de fermeture expire une heure après la signature, et personne ne peut changer son adresse, son montant ou ses frais.

<Fig src="/img/vault-send-usdc.webp" caption="Envoi d'USDC vers une adresse." />

## Fermer

**Close vault** renvoie tout à l'adresse choisie : tous les SOL, dépôt de rent compris, tous les USDC, et le reste de vos $BBLX après le burn des 69 derniers. Une fermeture prend au plus 1 SOL plus le rent ; si le vault contient davantage, le bunker signe d'abord des orders d'envoi pour le reste, puis la fermeture, avec un seul PIN, et ils s'exécutent dans l'ordre.

<Fig src="/img/vault-close.webp" caption="Fermeture : choisissez où tout part." />

La même clé peut rouvrir le vault plus tard : envoyez des SOL à la même adresse et activez. Les orders signés avant la fermeture ne pourront jamais s'exécuter.

## Frais

Tous les frais vont à celui qui exécute l'order. Brainblox ne prend rien. L'exécutant paie aussi les frais de transaction de Solana.

| Order | Frais pour l'exécutant | Brûlé |
|---|---|---|
| Envoyer des SOL | 0.001 SOL + 0.1 % des SOL envoyés | 69 $BBLX |
| Envoyer des USDC | 0.001 SOL + 0.1 % des USDC envoyés, payés en USDC | 69 $BBLX |
| Swap SOL → USDC ou tout token | 0.001 SOL + 0.1 % des SOL échangés | 69 $BBLX |
| Swap USDC → SOL | 0.001 SOL + 0.1 % du minimum de SOL reçu | 69 $BBLX |
| Swap USDC → un autre token | 0.001 SOL + 0.1 % des USDC échangés, payés en USDC | 69 $BBLX |
| Fermeture | 0.001 SOL + 0.1 % des SOL qui sortent, hors rent | 69 $BBLX |

Quand l'adresse de destination n'a pas encore de compte pour ce token, l'exécutant en crée un et les frais le couvrent : environ **0.00075 SOL** de plus. Le bunker affiche tous les frais avant la signature.

Exemple : swap de 0.1 SOL en USDC dans votre vault : 0.0011 SOL de frais et 69 $BBLX brûlés.

## Pourquoi un dépôt de rent

Solana ne garde un compte que s'il détient un solde minimum selon sa taille, appelé rent. Un vault garde votre clé publique ML-DSA-44 on-chain (environ 20 Ko), donc son minimum est d'environ **0.053 SOL** au tarif actuel. Ces SOL restent dans le vault comme dépôt, pas comme frais : vous ne pouvez pas les dépenser tant que le vault est ouvert, et la fermeture vous les rend avec tout le reste.

## Limites

| | |
|---|---|
| Un order | au plus 1 SOL ou 100 USDC, frais compris |
| Une fermeture | au plus 1 SOL plus le rent (les gros vaults se ferment en plusieurs orders, un seul PIN) |
| Slippage | fixé d'après le prix de Jupiter, 3 % au maximum |
| Order de swap | expire 10 minutes après la signature |
| Order d'envoi ou de fermeture | expire une heure après la signature |
| Dans le vault | SOL, USDC et $BBLX uniquement ; les autres tokens vont directement à une adresse |

::: warning Non audité
Le programme est un verified build sur Solana mainnet ([`3Uf6QVa2…`](https://solscan.io/account/3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743)) mais n'est pas encore audité. Gardez des montants modestes. Il est aussi définitif : son upgrade authority a été [révoquée](https://solscan.io/tx/5KesMnJJwJv5CbUb6wSENCy1ZKR4gCn3E9Qc5Z4trvU7qGyTJ65qtqCuFRkkXU9pe8CV4VoqPPnaM18dSRd4af6u), donc personne, l'équipe comprise, ne peut le modifier.
:::

::: danger Gardez vos 24 mots
Il n'y a aucune récupération. Si la clé est perdue, le contenu du vault l'est aussi.
:::

Pour aller plus loin : [Vaults](../openrelay/vaults), [Orders](../openrelay/orders), [Yard et page open relay](../openrelay/yard).
