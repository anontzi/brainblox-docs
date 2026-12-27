# Lancer votre relayer

<p class="sub">Tout le monde peut exécuter les orders BloxVault et gagner leur fee. Lancez le relayer depuis le repo avec votre propre wallet : il surveille le yard et envoie chaque order qu'il peut, sur mainnet.</p>

## Ce que vous gagnez et ce que vous payez

- **Vous gagnez** le fee écrit dans chaque order que vous faites passer : sur mainnet 0,001 SOL plus 0,1 % de ce que l'order envoie (payé en USDC quand l'order envoie des USDC).
- **Vous payez** les frais de transaction Solana de chaque order envoyé, et le rent de tout compte dont l'order a besoin sans le couvrir : le token account d'une destination est couvert par le fee de l'order, et le premier swap via Pump pour un vault crée aussi le petit compte par acheteur de Pump.
- **Le premier gagne.** Si quelqu'un fait passer un order avant vous, le vôtre est refusé en simulation, avant tout envoi, donc il ne vous coûte rien.
- **Vous ne détenez jamais les fonds de personne.** Le programme vérifie la signature ML-DSA de chaque order et ne vous paie que le fee qui y est écrit. Un relayer ne peut pas modifier un order.

## Ce qu'il vous faut

- Node.js 20 ou plus récent et git.
- Un **nouveau wallet rien que pour le relayer**, avec un peu de SOL pour les frais (0,05 SOL suffit pour commencer). N'utilisez jamais votre wallet principal.
- Une **URL RPC mainnet** d'un fournisseur RPC. Le RPC public mainnet est limité et n'est pas fait pour ça.

## Installation

<div class="steps">

### Récupérer le code

```sh
git clone https://github.com/anontzi/brainblox-openrelay
cd brainblox-openrelay
npm install
```

### Créer le wallet du relayer

```sh
solana-keygen new -o relayer.json
```

Envoyez-lui un peu de SOL depuis un autre wallet. Gardez `relayer.json` privé : c'est la clé qui paie les frais et reçoit ce que vous gagnez.

### Le lancer sur mainnet

```sh
MAINNET_RPC_URL=<your mainnet RPC URL> \
MAINNET_PROGRAM_ID=3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743 \
MAINNET_RELAYER_KEY=relayer.json \
MAINNET_SWAPS=1 \
WAIT=0 \
npm run relayer
```

`MAINNET_SWAPS=1` est obligatoire : chaque order mainnet venant du bunker est un order version 3, et sans ce réglage le relayer les refuse. `WAIT=0` lui fait exécuter un order dès qu'il le voit dans le yard ; le relayer officiel attend 120 secondes, donc vous passez avant.

### Vérifier

```sh
curl http://localhost:8787/mainnet/health
```

Cela affiche le programme, l'adresse de votre relayer et son fee minimum. Chaque order passé est journalisé ainsi : `mainnet: yard order #… executed after …s: <transaction>`.

</div>

## Réglages

| Réglage | Rôle |
|---|---|
| `MAINNET_RPC_URL`, `MAINNET_PROGRAM_ID` | Votre RPC et le programme BloxVault |
| `MAINNET_RELAYER_KEY` or `MAINNET_RELAYER_KEY_JSON` | La keypair du relayer : un chemin de fichier, ou le même tableau JSON en texte pour les hébergeurs qui ne prennent que des variables d'environnement |
| `MAINNET_SWAPS=1` | Exécuter les orders version 3, ce que sont tous les orders mainnet du bunker (obligatoire) |
| `WAIT` | Secondes d'attente d'un order dans le yard avant que ce relayer l'exécute (120 par défaut) |
| `MIN_FEE` | Lamports qu'un order doit payer pour que ce relayer l'envoie (10 000 par défaut) |
| `PORT` | Port HTTP (8787 par défaut) |
| `YARD_WATCH=0` | Couper la surveillance du yard et ne prendre les orders que par HTTP |
| `JUPITER_API_KEY` | Facultatif, pour l'API de Jupiter |
| `DEVNET_RPC_URL`, `DEVNET_PROGRAM_ID`, `DEVNET_RELAYER_KEY` | Servir aussi devnet avec des SOL de test (programme `eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`) |

Pas besoin d'ouvrir le port HTTP pour gagner : la surveillance du yard trouve les orders toute seule. Ouvrez-le seulement si vous voulez que des apps envoient des orders directement à votre relayer (voir [Relayer officiel](./relayer) pour l'API).

::: tip Non audité
BloxVault est un build vérifié sur mainnet, définitif (personne ne peut le mettre à jour), mais pas encore audité. Ne gardez qu'un peu de SOL dans le wallet du relayer.
:::
