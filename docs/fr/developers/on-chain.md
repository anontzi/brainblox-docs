# Preuves on-chain

<p class="sub">Tout ce qui se trouve derrière Brainblox et que vous pouvez vérifier vous-même sur Solana.</p>

## Modèles

| Modèle | Réseau | Preuve |
|---|---|---|
| Q404 Spark | mainnet | 28 928 morceaux de 723 octets, sha256 `cbf89622…1b3be65c8`, [transaction du manifeste](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq) ; tous les ids dans `q404-spark-txs.json` |
| Brainblox Q404-0.1 | mainnet | 5 218 transactions memo commençant par "brainblox Q404-0.1" ; [tx du manifest](https://solscan.io/tx/5fhYw9P9RtoXuUikowMg3hkkqe9G8AkadSYB4UYLjoiJokJoxzBPhj4wkYAsrsa2it9ry7AKUKSpGbFbvbwJCYU2) signée avec notre clé ML-DSA-44 ; chaque id dans `q404-txs.json` |
| Core, Qwen3.5-0.8B Q4_K_M | Edgenet | 130 010 morceaux de 4 096 octets, sha256 `bd258782…121dc517`, [première transaction](https://explorer.solana.com/tx/599e364f3651f0838c143c204d72926e9f9d2d6288bd4ea2d6fd48e6ef76042f?cluster=custom&customUrl=https%3A%2F%2Fedgenet.solana.com) ; chaque id dans `txs.json` |
| Lite, SmolLM2-135M | Edgenet | 25 746 morceaux, [premier morceau](https://explorer.solana.com/tx/a1e5a951fdf89263d9b96ff078c6ad9af411fdb20b49107fb408ac3f814185f6?cluster=edgenet) ; chaque id dans `txs-lite.json` |
| Core sur devnet | devnet | Les 380 370 morceaux sont en ligne ; chacun est refusé on-chain si sa signature ML-DSA-44 n’est pas valide |

Sur Edgenet, le réseau vérifie lui-même la signature ML-DSA-44 de chaque morceau (SIMD-0759). Sur devnet, qui n'accepte pas encore de payeurs ML-DSA, c'est notre programme qui la vérifie.

## Programmes

| Programme | Réseau | Adresse |
|---|---|---|
| Brainblox PQ (morceaux de modèle) | devnet | [`9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL`](https://explorer.solana.com/address/9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL?cluster=devnet) |
| Brainblox open relay (vaults) | devnet | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet) |

Les deux publient un IDL Codama et un security.txt avec le programme Program Metadata, pour que les explorateurs affichent leurs instructions en clair.

## Activité des joueurs

Les synchronisations d'XP, les liens de wallets de récompenses, les exemples Teach Q404 et les orders open relay sont des memos signés ML-DSA sur Edgenet, chacun sur son propre compte de board. Une copie des boards XP, liens et Teach est gardée dans `archive/board.jsonl` du repo du jeu, mise à jour toutes les 3 heures.

::: info Réseaux de test
Edgenet et devnet peuvent être réinitialisés. Quand Edgenet a été réinitialisé le 2026-12-23, les modèles ont été uploadés à nouveau avec la même clé ML-DSA-44.
:::
