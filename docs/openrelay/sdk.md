# SDK

<p class="sub">Two small JavaScript modules: build, sign and read orders, and post them to the open relay yard. They run in the browser and in Node.</p>

The SDK is on npm as [`brainblox-openrelay`](https://www.npmjs.com/package/brainblox-openrelay); the source is in the [brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay) repo (`sdk/`). Build your own app on it; issues and pull requests are welcome.

```sh
npm install brainblox-openrelay
```

## Sign an order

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

## Send it

<Tabs :labels="['Official relayer', 'Open relay yard']">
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

## Reference

### `sdk/order.mjs`

| Export | What it does |
|---|---|
| `newKey(seed?)` | a new ML-DSA-44 key (the same seed gives the same key) |
| `vaultFor(program, publicKey)` | `{ vault, bump }`, the vault PDA for a key |
| `encodeOrder({...})` | the 158 bytes to sign |
| `signOrder(order, secretKey)` | the ML-DSA-44 signature |
| `decodeOrder(bytes)` | the fields of an order |
| `createVaultIxs({...})` | the instructions that make a vault and lock its key |
| `executeIx({...})` | the instruction that runs a signed order |
| `vaultState(data)` | `open` (with its next number), `closed`, `partial` or `none` |
| `nextOrderNumber(data)` | a vault's next order number |
| `NETWORK`, `KIND`, `MAX_PER_ORDER`, `VAULT_LEN` | constants |

### `sdk/yard.mjs`

| Export | What it does |
|---|---|
| `edgenetKey(seed)` | an Edgenet key in the same shape as the game's, from the same seed |
| `postToYard(key, order, signature)` | posts the order to the yard on Edgenet |
| `readYard({ url?, limit? })` | the newest orders in the yard |
| `yardMemo` / `parseYardMemo` | the memo format |
| `YARD`, `EDGENET` | the yard account and the Edgenet RPC |

Instructions are built with [@solana/kit](https://github.com/anza-xyz/kit); send them as a **v1** transaction with a compute limit (about 600,000 for an order, 1,400,000 to make a vault).
