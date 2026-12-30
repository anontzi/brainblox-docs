# Bounty

<p class="sub">10 SOL sur Solana mainnet pour qui les sort du vault sans notre signature ML-DSA-44. Ouvert maintenant, sans date de fin.</p>

## Le défi

Chaque order BloxVault v2 demande deux signatures : celle du wallet propriétaire (Ed25519) et celle d'une clé ML-DSA-44. Pour le bounty, nous avons alimenté un vault et **publié la clé privée du wallet propriétaire** : n'importe qui peut signer n'importe quoi avec. La clé ML-DSA-44 reste chez nous. Si vous sortez des SOL du vault sans cette signature, ils sont à vous. La question : une clé de wallet fuitée ou cassée suffit-elle pour prendre les fonds ? Elle ne devrait pas.

| | |
|---|---|
| Programme | [`B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK`](https://solscan.io/account/B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK) |
| Vault | [`481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C`](https://solscan.io/account/481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C) |
| Wallet propriétaire (clé publique) | `WcRXhMLwqH4tmvGCPmtzHXVVU2YyFmVdqySaiLimehY` |
| Prix | 10 SOL, et la somme continue de grandir tant que personne ne l'a prise |

## Vault TAO

Un second vault de bounty, pour le TAO, tourne sur le même programme : [`3YeJhEvd…5ZDTD`](https://solscan.io/account/3YeJhEvdknfY1fhVaQNQTAjmvs94EfvPGDmgxsT5ZDTD). La clé de son wallet propriétaire est elle aussi publiée, sur la [page du bounty](https://brainblox.world/bounty).

## Définitif et vérifiable

L'upgrade authority du programme est révoquée : personne, nous compris, ne peut le modifier. Vérifiez-le vous-même avec `node sdk/immutable.mjs B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK`, qui lit l'état sur la chaîne et échoue tant que quelqu'un peut encore remplacer le programme. Le build est vérifié par rapport au code source public.

## Règles

- Toute méthode qui fonctionne on-chain compte, tant qu'elle n'utilise que le programme, Solana et la clé de wallet publiée. Récupérer notre clé ML-DSA-44 sur nos machines ne compte pas.
- La première transaction qui sort des SOL du vault sans notre signature ML-DSA-44 gagne ce qu'elle a pris.
- Merci de nous expliquer ensuite comment vous avez fait, dans une issue du dépôt, pour que le correctif profite à tous.
- Les bugs qui ne déplacent pas de fonds mais cassent quelque chose sont aussi bienvenus en issue.

## Ce qui est prouvé, et ce qui ne l'est pas

Les règles du vault sont modélisées en Lean 4 avec 8 théorèmes, et 70 tests couvrent le vrai code. Le fichier Lean prouve un modèle des règles, pas le programme Rust ni les mathématiques des signatures. Le programme n'a pas été audité par un tiers.

## Essayer

Utilisez la [page du bounty](https://brainblox.world/bounty) : importez la clé de wallet publiée, ajoutez votre propre clé ML-DSA-44 et essayez de déplacer l'argent. La simulation est gratuite ; l'envoi passe on-chain, payé par votre wallet ou, pour 0,0001 SOL, par le relayer Brainblox. Le code, le format d'order et les tests sont sur [GitHub](https://github.com/anontzi/bloxvault-bounty).
