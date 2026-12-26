# SDK

<p class="sub">Dos pequeños módulos de JavaScript: crear, firmar y leer orders, y publicarlos en el board de open relay. Funcionan en el navegador y en Node.</p>

El SDK está en el repo [brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay) (`sdk/`). Aún no está en npm; clona el repo e importa desde él.

```sh
git clone https://github.com/anontzi/brainblox-openrelay
cd brainblox-openrelay && npm install
```

## Firmar un order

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

## Enviarlo

<Tabs :labels="['Relayer oficial', 'Board de open relay']">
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

## Referencia

### `sdk/order.mjs`

| Export | Qué hace |
|---|---|
| `newKey(seed?)` | una nueva clave ML-DSA-44 (la misma seed da la misma clave) |
| `vaultFor(program, publicKey)` | `{ vault, bump }`, la PDA del vault para una clave |
| `encodeOrder({...})` | los 158 bytes que se firman |
| `signOrder(order, secretKey)` | la firma ML-DSA-44 |
| `decodeOrder(bytes)` | los campos de un order |
| `createVaultIxs({...})` | las instrucciones que crean un vault y fijan su clave |
| `executeIx({...})` | la instrucción que ejecuta un order firmado |
| `vaultState(data)` | `open` (con su siguiente número), `closed`, `partial` o `none` |
| `nextOrderNumber(data)` | el siguiente número de order de un vault |
| `NETWORK`, `KIND`, `MAX_PER_ORDER`, `VAULT_LEN` | constantes |

### `sdk/board.mjs`

| Export | Qué hace |
|---|---|
| `edgenetKey(seed)` | una clave de Edgenet con la misma forma que la del juego, a partir de la misma seed |
| `postToBoard(key, order, signature)` | publica el order en el board de Edgenet |
| `readBoard({ url?, limit? })` | los orders más recientes del board |
| `boardMemo` / `parseBoardMemo` | el formato del memo |
| `BOARD`, `EDGENET` | la cuenta del board y el RPC de Edgenet |

Las instrucciones se crean con [@solana/kit](https://github.com/anza-xyz/kit); envíalas como transacción **v1** con un límite de compute (unos 600.000 para un order, 1.400.000 para crear un vault).
