# SDK

<p class="sub">两个小型 JavaScript 模块：创建、签名和读取 order，并把它们发布到 open relay board。可在浏览器和 Node 中运行。</p>

SDK 在 [brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay) 仓库（`sdk/`）中。目前还没有发布到 npm；克隆仓库后从中导入。

```sh
git clone https://github.com/anontzi/brainblox-openrelay
cd brainblox-openrelay && npm install
```

## 签名一个 order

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

## 发送

<Tabs :labels="['官方 relayer', 'Open relay board']">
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

## 参考

### `sdk/order.mjs`

| 导出 | 作用 |
|---|---|
| `newKey(seed?)` | 新的 ML-DSA-44 密钥（同一个 seed 得到同一把密钥） |
| `vaultFor(program, publicKey)` | `{ vault, bump }`，某把密钥对应的 vault PDA |
| `encodeOrder({...})` | 要签名的 158 字节 |
| `signOrder(order, secretKey)` | ML-DSA-44 签名 |
| `decodeOrder(bytes)` | order 的各个字段 |
| `createVaultIxs({...})` | 创建 vault 并锁定其密钥的指令 |
| `executeIx({...})` | 执行已签名 order 的指令 |
| `vaultState(data)` | `open`（附下一个编号）、`closed`、`partial` 或 `none` |
| `nextOrderNumber(data)` | vault 的下一个 order 编号 |
| `NETWORK`, `KIND`, `MAX_PER_ORDER`, `VAULT_LEN` | 常量 |

### `sdk/board.mjs`

| 导出 | 作用 |
|---|---|
| `edgenetKey(seed)` | 由同一个 seed 生成、与游戏格式相同的 Edgenet 密钥 |
| `postToBoard(key, order, signature)` | 把 order 发布到 Edgenet 上的 board |
| `readBoard({ url?, limit? })` | board 上最新的 order |
| `boardMemo` / `parseBoardMemo` | memo 格式 |
| `BOARD`, `EDGENET` | board 账户和 Edgenet RPC |

指令用 [@solana/kit](https://github.com/anza-xyz/kit) 构建；以 **v1** 交易发送，并设置 compute 上限（一个 order 约 600,000，创建 vault 约 1,400,000）。
