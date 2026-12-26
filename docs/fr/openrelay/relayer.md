# Relayer officiel

<p class="sub">Un petit programme que tout le monde peut faire tourner. Il prend un order signé, le vérifie, le simule et l'envoie, en payant le fee Solana depuis son propre wallet.</p>

## Ce qu'il fait

<div class="steps">

### Il reçoit l'order signé
Par HTTP : l'order (158 octets) et sa signature ML-DSA, en base64.

### Il le vérifie
Bon réseau et bon programme, un type qu'il connaît, un fee au moins égal à son minimum, pas expiré, et le prochain numéro d'order du vault.

### Il le simule
Rien n'est envoyé si le programme le refuserait : un mauvais order ne coûte rien au relayer.

### Il l'envoie
En transaction v1, signée par le wallet Ed25519 du relayer comme payeur du fee. Le programme rembourse au relayer le fee écrit dans l'order.

</div>

Le relayer ne détient jamais les fonds de personne et ne peut pas modifier un order. Le pire qu'il puisse faire est de ne pas l'envoyer, et alors n'importe qui d'autre peut le faire.

## En faire tourner un

```sh
RPC_URL=https://api.devnet.solana.com \
PROGRAM_ID=eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm \
NETWORK=devnet RELAYER_KEY=relayer-keypair.json \
npm run relayer
```

`PORT` (8787 par défaut) et `MIN_FEE` (lamports qu'un order doit payer, 10 000 par défaut) sont optionnels.

Pour en lancer un sur mainnet et gagner les fees des orders, suivez [Lancer votre relayer](./run-relayer).

## API HTTP

| Requête | Ce qu'elle fait |
|---|---|
| `GET /health` | programme, réseau, adresse du relayer, fee minimum |
| `GET /vault/<public key>` | adresse du vault, état, prochain numéro d'order, solde et rent nécessaire (clé publique en base64) |
| `POST /vault {publicKey}` | crée le vault dès que son adresse contient assez de SOL pour le rent |
| `POST /order {order, signature}` | vérifie, simule et envoie un order signé |
| `POST /rpc {method, params}` | pour les pages : transmet les lectures, la simulation et une transaction signée par la page elle-même au RPC du relayer (le RPC public mainnet refuse les navigateurs) ; les autres méthodes sont refusées |
| `GET /mainnet/quote?…` | pour les pages : la réponse build de Jupiter pour un swap, demandée par le relayer |

Ajoutez `/mainnet` ou `/devnet` devant chaque chemin pour choisir le réseau (par exemple `GET /mainnet/health`) ; sans préfixe, c'est mainnet. Un seul relayer peut servir les deux réseaux, chacun avec son RPC, son programme et sa clé (réglages `DEVNET_*` et `MAINNET_*`).

Les erreurs reviennent en `{ "error": "…" }` avec le statut 400, en mots simples (par exemple "the vault expects order number 3, this is 2").

::: tip
Le relayer officiel tourne sur `https://relay.brainblox.world` pour les deux réseaux. Il surveille aussi le yard et exécute tout order que personne n'exécute en 120 secondes, sur le réseau signé dedans.
:::
