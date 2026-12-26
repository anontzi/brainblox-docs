# SDK

<p class="sub">Deux petits modules JavaScript : construire, signer et lire des orders, et les publier sur le board open relay. Ils tournent dans le navigateur et dans Node.</p>

Le SDK se trouve dans le repo [brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay) (`sdk/`). Il n'est pas encore sur npm ; clonez le repo et importez depuis celui-ci.

```sh
git clone https://github.com/anontzi/brainblox-openrelay
cd brainblox-openrelay && npm install
```

## Signer un order

```js
import { edgenetKey } from './sdk/board.mjs'
import { vaultFor, encodeOrder, signOrder, NETWORK, KIND } from './sdk/order.mjs'

const program = 'eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm'   // devnet
const key = edgenetKey(seed)            // seed: 32 bytes, the same seed the game's 24 words make
const { vault } = await vaultFor(program, key.keys.publicKey)

const order = encodeOrder({
  network: NETWORK.devnet, program, vault,
  number: 0n,                                   // the vault's next order number
  expires: BigInt(Math.floor(Date.now() / 1000) + 3600),
  kind: KIND.sendSol, destination: 'DEST_ADDRESS',
  amount: 100_000_000n,                         // 0.1 SOL
  fee: 20_000n,                                 // for whoever sends it
})
const signature = signOrder(order, key.keys.secretKey)   // ML-DSA-44, offline
```

## L'envoyer

<Tabs :labels="['Relayer officiel', 'Board open relay']">
<Tab>

```js
const b64 = u => btoa(String.fromCharCode(...u))
await fetch('http://127.0.0.1:8787/order', {
  method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ order: b64(order), signature: b64(signature) }),
})
```

</Tab>
<Tab>

```js
import { postToBoard, readBoard } from './sdk/board.mjs'

await postToBoard(key, order, signature)   // a native ML-DSA tx on Edgenet, no Ed25519 wallet
const orders = await readBoard()           // [{ tx, time, order, signature }], newest first
```

</Tab>
</Tabs>

## Référence

### `sdk/order.mjs`

| Export | Ce qu'il fait |
|---|---|
| `newKey(seed?)` | une nouvelle clé ML-DSA-44 (la même seed donne la même clé) |
| `vaultFor(program, publicKey)` | `{ vault, bump }`, la PDA du vault pour une clé |
| `encodeOrder({...})` | les 158 octets à signer |
| `signOrder(order, secretKey)` | la signature ML-DSA-44 |
| `decodeOrder(bytes)` | les champs d'un order |
| `createVaultIxs({...})` | les instructions qui créent un vault et verrouillent sa clé |
| `executeIx({...})` | l'instruction qui exécute un order signé |
| `vaultState(data)` | `open` (avec son prochain numéro), `closed`, `partial` ou `none` |
| `nextOrderNumber(data)` | le prochain numéro d'order d'un vault |
| `NETWORK`, `KIND`, `MAX_PER_ORDER`, `VAULT_LEN` | constantes |

### `sdk/board.mjs`

| Export | Ce qu'il fait |
|---|---|
| `edgenetKey(seed)` | une clé Edgenet de même forme que celle du jeu, à partir de la même seed |
| `postToBoard(key, order, signature)` | publie l'order sur le board sur Edgenet |
| `readBoard({ url?, limit? })` | les orders les plus récents du board |
| `boardMemo` / `parseBoardMemo` | le format du memo |
| `BOARD`, `EDGENET` | le compte du board et le RPC Edgenet |

Les instructions sont construites avec [@solana/kit](https://github.com/anza-xyz/kit) ; envoyez-les en transaction **v1** avec une limite de compute (environ 600 000 pour un order, 1 400 000 pour créer un vault).
