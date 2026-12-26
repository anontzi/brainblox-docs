# Yard et page open relay

<p class="sub">Publiez votre order signé sur un yard public sur Solana Edgenet. N'importe qui peut l'exécuter depuis la page open relay avec son propre wallet et gagner son fee. Personne ne l'exécute dans les 120 secondes ? Le relayer officiel s'en charge.</p>

## Le yard

Un order signé est publié en memo sur Solana Edgenet : `brainblox openrelay devnet | ` (ou `mainnet`) suivi du base64 de l'order et de sa signature. C'est une transaction ML-DSA native (SIMD-0759) signée et payée avec **votre propre clé ML-DSA** : pas de wallet Ed25519, pas de serveur à nous. Chaque publication liste le compte du yard `sha256("brainblox open relay yard v1")`, donc une seule requête trouve tous les orders.

Une publication fait environ 7,4 Ko, sous la limite de 8 192 octets d'Edgenet, et utilise environ 1,2 million de compute units, car le programme memo vérifie chaque octet.

::: info Pourquoi Edgenet
Aujourd'hui, seul Edgenet accepte des transactions signées et payées par une clé ML-DSA. Votre order est toujours signé hors ligne, et les fonds bougent là où vit votre vault : sur mainnet (devnet si vous l'avez choisi pour essayer avec des SOL de test). Quand ML-DSA natif arrivera sur mainnet (prévu en février 2027), le yard pourra y aller aussi.
:::

## La page

La page open relay liste les orders du yard et les exécute avec n'importe quel wallet Wallet Standard qui signe des transactions v1 Backpack et Jupiter Wallet signent les transactions v1 : avec l'un des deux installé, la page affiche tout de suite **Connect Backpack** ou **Connect Jupiter Wallet**. Phantom et MetaMask ne signent pour l'instant que legacy et v0, et un order de vault a besoin de v1 (environ 2,7 Ko, au-delà des 1 232 octets de v0), donc la page les affiche grisés avec « can't sign v1 yet ». Sans wallet v1, les orders passent quand même : le relayer officiel exécute tout order que personne ne prend en 120 secondes, et chacun peut lancer son propre relayer depuis le repo.

<Fig src="/img/openrelay-page.webp" caption="La page open relay : les plus gros orders d'abord, un avertissement sur tout vault contenant plus de 1 SOL." />

- Les orders pas encore exécutés viennent d'abord, **les plus gros d'abord**. Les orders exécutés restent listés sous **Executed** ; ceux expirés viennent en dernier.
- Statuts : **Ready**, **Waiting for an earlier order**, **Executed**, **Expired**.
- **Execute** simule d'abord l'order : un order qui échouerait ne demande rien à votre wallet. Ensuite votre wallet signe, vous payez le fee Solana, et le programme vous paie le fee de l'order.
- Si deux personnes exécutent le même order, la première arrivée prend le fee ; l'autre est refusée, en général par la vérification avant tout envoi.

<Fig src="/img/openrelay-executed.webp" caption="Testé sur devnet : un order du vrai yard Edgenet, exécuté depuis la page et marqué Executed." />

## Relayer officiel ou open relay ?

| | Relayer officiel | Open relay |
|---|---|---|
| Qui l'envoie | notre relayer, automatiquement | n'importe qui, à la main |
| Vitesse | quelques secondes | dès que quelqu'un l'exécute |
| Comment l'order voyage | directement au relayer | un yard public sur Edgenet |
| Si notre serveur est en panne | ne marche pas | marche toujours |
| Peut-il retenir votre order | oui, en ne l'envoyant pas | non, tout le monde peut l'envoyer |

Le même order peut passer par les deux ; le premier arrivé s'exécute et l'autre est refusé.

::: warning Public avant de s'exécuter
Les orders du yard sont publics avant de s'exécuter. C'est ce qui permet à n'importe qui de les exécuter ; ce n'est pas privé. Edgenet peut être réinitialisé : les orders encore en attente doivent alors être republiés, et de toute façon chaque order expire.
:::
