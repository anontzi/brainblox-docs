# Fonctionnement d'open relay

<p class="sub">Un vault que seule votre clé ML-DSA peut déplacer, et des orders que tout le monde peut envoyer. Aucun serveur auquel vous devez faire confiance. En ligne sur Solana mainnet : ouvrez <a href="https://brainblox.world/bunker">brainblox.world/bunker</a> et appuyez sur Vault (<a href="/fr/bunker/vault">guide pas à pas</a>). Choisissez Devnet dans le menu Network pour l'essayer avec des SOL de test.</p>

<span class="pill live">En ligne sur mainnet</span> <span class="pill devnet">Devnet pour tester</span>

<Fig src="/img/openrelay-flow.webp" caption="Tout le flux : créer un vault une fois, signer chaque order hors ligne, l'envoyer par n'importe quel moyen, et le programme vérifie tout." />

## En bref

- **Votre vault n'obéit qu'à une clé** : votre clé ML-DSA-44, verrouillée à la création du vault. Personne d'autre ne peut déplacer vos fonds : ni nous, ni un relayer, ni celui qui envoie votre transaction.
- **Vous signez les orders hors ligne.** Un order indique combien envoyer, où, le fee pour celui qui l'envoie, son numéro d'order et sa date d'expiration.
- **Tout le monde peut l'envoyer.** Notre relayer pour une exécution rapide, ou le yard open relay, où n'importe qui peut l'exécuter avec son wallet et gagner son fee.
- **Le programme vérifie tout** avant que le moindre SOL ne bouge, et refuse un order modifié, déjà utilisé, expiré, ou fait pour un autre vault, programme ou réseau.

## Pourquoi

Un order signé a encore besoin de quelqu'un pour le mettre on-chain et payer le fee de transaction Ed25519 de Solana. La plupart des systèmes règlent ça avec un seul serveur d'entreprise. Avec open relay :

- aucun serveur auquel faire confiance : si le nôtre tombe, n'importe qui peut encore envoyer votre order
- personne ne peut bloquer votre order, puisque tout le monde peut l'exécuter
- les relayers ne peuvent pas tricher : un seul octet modifié casse la signature
- les exécutants gagnent un petit fee pour le faire

Les signatures ML-DSA natives de Solana (SIMD-0759) sont en ligne sur Edgenet et attendues sur mainnet en février 2027. D'ici là, c'est ainsi qu'une clé ML-DSA déplace des fonds sur devnet et mainnet.

## Statut

| | |
|---|---|
| Programme sur devnet | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet), IDL et security.txt publiés |
| SDK, relayer, yard, page open relay | Faits, testés de bout en bout sur devnet et Edgenet |
| Tests | 23, chaque triche refusée |
| UI sur la page du bunker | En ligne sur mainnet et devnet ([guide](/fr/bunker/vault)) ; dans le jeu ensuite |
| Mainnet | En ligne, programme vérifié [`3Uf6QVa2…`](https://solscan.io/account/3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743) : chaque ordre brûle 69 $BBLX et paie à son exécuteur 0,001 SOL plus 0,1 % |
| Audit | Non audité : un order prend au plus 1 SOL ou 100 USDC |

Source : [github.com/anontzi/brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay)
