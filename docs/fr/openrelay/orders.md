# Orders

<p class="sub">Un order fait 158 octets (version 1), 238 octets (version 2) ou 279 octets (version 3, avec USDC et swaps), signé hors ligne avec ML-DSA-44. Le programme lit les mêmes octets et vérifie chaque champ avant que quoi que ce soit ne bouge.</p>

## Les champs

| Octets | Champ | Ce que vérifie le programme |
|---|---|---|
| 0–18 | `"brainblox-openrelay"` | doit correspondre |
| 19 | version, `1` | doit correspondre |
| 20 | réseau : `1` devnet, `2` mainnet | doit être le réseau pour lequel le programme est compilé |
| 21–52 | adresse du programme | doit être ce programme |
| 53–84 | adresse du vault | doit être le vault de l'instruction |
| 85–92 | numéro d'order | doit être le prochain numéro du vault ; il augmente de un quand l'order s'exécute |
| 93–100 | expiration (secondes unix) | refusé après cette heure |
| 101 | type : `1` envoyer des SOL, `2` fermer le vault | les types inconnus sont refusés |
| 102–133 | destination | doit être le compte de destination de l'instruction |
| 134–141 | montant (lamports) | envoyé à la destination ; `0` pour une fermeture |
| 142–149 | fee (lamports) | payé à celui qui envoie l'order |
| 150–157 | minimum reçu | swaps : le moins que la destination doit recevoir ; `0` pour les autres orders version 3 |
| 158–189 | mint du token brûlé (version 2) | brûlé depuis le compte token du vault ; que des zéros si aucun |
| 190–197 | quantité brûlée (version 2) | unités brutes du token ; sur mainnet le bunker écrit 69 $BBLX |
| 198–229 | adresse de la plateforme (version 2) | reçoit les frais de plateforme ; que des zéros si aucune |
| 230–237 | frais de plateforme (version 2) | lamports ; le bunker écrit 0 |
| 238 | ce qui sort du vault (version 3) | `0` SOL, `1` USDC |
| 239–270 | token acheté par un swap (version 3) | son mint ; que des zéros pour SOL |
| 271–278 | frais en USDC (version 3) | unités brutes, payés à celui qui envoie l'order quand des USDC sortent du vault |

Les orders version 1 tournent sur le programme devnet que tout le monde utilise (`eyr2uY8w…`). Les orders version 2 tournent sur le programme mainnet et sa copie de test sur devnet (`92cERu4E…`) ; le burn et les frais de plateforme sont signés comme le reste, personne ne peut les sauter ni les changer.

Les orders version 3 s'exécutent sur le programme mainnet : le kind `3` envoie des USDC, le kind `4` échange des SOL ou des USDC via Jupiter contre au moins le minimum reçu. Celui qui exécute un swap choisit la route ; le programme vérifie qu'il n'est pas sorti plus que le montant du vault et qu'au moins le minimum est arrivé.

La signature fait 2 420 octets. Une instruction `Execute` fait 2 579 octets (2 659 en version 2), elle est donc envoyée en transaction v1 (jusqu'à 4 096 octets, en ligne sur mainnet depuis septembre 2026). Un order avec sa vérification ML-DSA utilise environ 275 000 compute units.

## Pourquoi chaque champ existe

- **Programme, réseau et vault** empêchent d'utiliser un order ailleurs.
- **Le numéro d'order** empêche les rejeux : chaque order s'exécute une fois, dans l'ordre. Un order refusé ne consomme pas son numéro.
- **L'expiration** empêche quelqu'un de garder un order et de l'envoyer bien plus tard.
- **Destination, montant et fee** sont signés : personne ne peut changer où vont les SOL ni augmenter son propre fee.

## Codes d'erreur

| Code | Nom | Signification |
|---|---|---|
| 3 | WrongVaultAddress | l'adresse du vault ne correspond pas à la clé |
| 4 | VaultExists | le vault existe déjà |
| 5 | NotAVault | pas un vault ouvert |
| 6 | WrongDomain | pas un order Brainblox |
| 7 | WrongNetwork | signé pour un autre réseau |
| 8 | WrongProgram | signé pour un autre programme |
| 9 | WrongVault | signé pour un autre vault |
| 10 | UnknownKind | type d'order inconnu |
| 11 | WrongDestination | une autre destination que celle signée |
| 12 | WrongOrderNumber | déjà exécuté, ou pas encore son tour |
| 13 | Expired | l'order a expiré |
| 14 | BadSignature | la signature ne correspond pas à la clé du vault |
| 15 | NotEnoughFunds | plus que ce que contient le vault, ou que son rent |
| 16 | BadOrder | un order de fermeture avec un montant |
| 17 | TooBig | plus de 1 SOL ou 100 USDC dans un seul order |
| 18 | BadTokenAccounts | mauvais comptes token pour cet order |
| 19 | NotEnoughTokens | le vault contient moins de tokens que l'order n'en demande |
| 20 | BadSwap | la route du swap a fait quelque chose d'interdit |
| 21 | TooLittleOut | le swap donne moins que le minimum signé |

Spécification complète : [ORDER.md](https://github.com/anontzi/brainblox-openrelay/blob/main/ORDER.md)
