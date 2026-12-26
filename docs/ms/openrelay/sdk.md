# SDK

<p class="sub">Dua modul JavaScript kecil: bina, tandatangan dan baca order, dan siarkannya ke yard open relay. Ia berjalan dalam pelayar dan Node.</p>

SDK ada di npm sebagai [`brainblox-openrelay`](https://www.npmjs.com/package/brainblox-openrelay); kod sumbernya dalam repo [brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay) (`sdk/`). Bina app anda sendiri di atasnya; issues dan pull request dialu-alukan.

```sh
npm install brainblox-openrelay
```

## Tandatangan order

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

## Hantarnya

<Tabs :labels="['Relayer rasmi', 'Yard open relay']">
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

## Rujukan

### `sdk/order.mjs`

| Export | Apa yang ia buat |
|---|---|
| `newKey(seed?)` | kunci ML-DSA-44 baharu (seed yang sama memberi kunci yang sama) |
| `vaultFor(program, publicKey)` | `{ vault, bump }`, PDA vault untuk sesuatu kunci |
| `encodeOrder({...})` | 158 bait untuk ditandatangani |
| `signOrder(order, secretKey)` | tandatangan ML-DSA-44 |
| `decodeOrder(bytes)` | medan-medan sesuatu order |
| `createVaultIxs({...})` | arahan yang membuat vault dan mengunci kuncinya |
| `executeIx({...})` | arahan yang menjalankan order bertandatangan |
| `vaultState(data)` | `open` (dengan nombor seterusnya), `closed`, `partial` atau `none` |
| `nextOrderNumber(data)` | nombor order seterusnya sesuatu vault |
| `NETWORK`, `KIND`, `MAX_PER_ORDER`, `VAULT_LEN` | pemalar |

### `sdk/yard.mjs`

| Export | Apa yang ia buat |
|---|---|
| `edgenetKey(seed)` | kunci Edgenet dalam bentuk yang sama seperti kunci permainan, daripada seed yang sama |
| `postToYard(key, order, signature)` | menyiarkan order ke yard di Edgenet |
| `readYard({ url?, limit? })` | order terbaharu di yard |
| `yardMemo` / `parseYardMemo` | format memo |
| `YARD`, `EDGENET` | akaun yard dan RPC Edgenet |

Arahan dibina dengan [@solana/kit](https://github.com/anza-xyz/kit); hantarnya sebagai transaksi **v1** dengan had compute (kira-kira 600,000 untuk satu order, 1,400,000 untuk membuat vault).
