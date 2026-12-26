# SDK

<p class="sub">Deux petits modules JavaScript : construire, signer et lire des orders, et les publier sur le yard open relay. Ils tournent dans le navigateur et dans Node.</p>

Le SDK est sur npm sous le nom [`brainblox-openrelay`](https://www.npmjs.com/package/brainblox-openrelay) ; le code est dans le repo [brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay) (`sdk/`). Construisez votre propre app dessus ; issues et pull requests bienvenues.

```sh
npm install brainblox-openrelay
```

## Signer un order

```js
import { edgenetKey } from 'brainblox-openrelay/yard'
import { vaultFor, encodeOrder, signOrder, NETWORK, KIND } from 'brainblox-openrelay/order'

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

<Tabs :labels="['Relayer officiel', 'Yard open relay']">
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
import { postToYard, readYard } from 'brainblox-openrelay/yard'

await postToYard(key, order, signature)   // a native ML-DSA tx on Edgenet, no Ed25519 wallet
const orders = await readYard()           // [{ tx, time, order, signature }], newest first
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

### `sdk/yard.mjs`

| Export | Ce qu'il fait |
|---|---|
| `edgenetKey(seed)` | une clé Edgenet de même forme que celle du jeu, à partir de la même seed |
| `postToYard(key, order, signature)` | publie l'order sur le yard sur Edgenet |
| `readYard({ url?, limit? })` | les orders les plus récents du yard |
| `yardMemo` / `parseYardMemo` | le format du memo |
| `YARD`, `EDGENET` | le compte du yard et le RPC Edgenet |

Les instructions sont construites avec [@solana/kit](https://github.com/anza-xyz/kit) ; envoyez-les en transaction **v1** avec une limite de compute (environ 600 000 pour un order, 1 400 000 pour créer un vault).
