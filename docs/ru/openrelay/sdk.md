# SDK

<p class="sub">Два небольших модуля на JavaScript: создавать, подписывать и читать order и публиковать их на yard open relay. Работают в браузере и в Node.</p>

SDK опубликован в npm как [`brainblox-openrelay`](https://www.npmjs.com/package/brainblox-openrelay); код лежит в репозитории [brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay) (`sdk/`). Стройте на нём своё приложение; issues и pull requests приветствуются.

```sh
npm install brainblox-openrelay
```

## Подписать order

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

## Отправить

<Tabs :labels="['Официальный relayer', 'Yard open relay']">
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

## Справочник

### `sdk/order.mjs`

| Export | Что делает |
|---|---|
| `newKey(seed?)` | новый ключ ML-DSA-44 (одна и та же seed даёт один и тот же ключ) |
| `vaultFor(program, publicKey)` | `{ vault, bump }`, PDA vault для ключа |
| `encodeOrder({...})` | 158 байт для подписи |
| `signOrder(order, secretKey)` | подпись ML-DSA-44 |
| `decodeOrder(bytes)` | поля order |
| `createVaultIxs({...})` | инструкции, которые создают vault и закрепляют его ключ |
| `executeIx({...})` | инструкция, которая исполняет подписанный order |
| `vaultState(data)` | `open` (со следующим номером), `closed`, `partial` или `none` |
| `nextOrderNumber(data)` | следующий номер order у vault |
| `NETWORK`, `KIND`, `MAX_PER_ORDER`, `VAULT_LEN` | константы |

### `sdk/yard.mjs`

| Export | Что делает |
|---|---|
| `edgenetKey(seed)` | ключ Edgenet того же вида, что и в игре, из той же seed |
| `postToYard(key, order, signature)` | публикует order на yard в Edgenet |
| `readYard({ url?, limit? })` | самые новые order на yard |
| `yardMemo` / `parseYardMemo` | формат memo |
| `YARD`, `EDGENET` | аккаунт yard и RPC Edgenet |

Инструкции собираются через [@solana/kit](https://github.com/anza-xyz/kit); отправляйте их **v1**-транзакцией с лимитом compute (около 600 000 для order, 1 400 000 для создания vault).
