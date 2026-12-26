# 官方 relayer

<p class="sub">一个任何人都能运行的小程序。它接收签好的 order，检查、模拟并发送，用自己的 wallet 支付 Solana 的费用。</p>

## 它做什么

<div class="steps">

### 接收签好的 order
通过 HTTP：order（158 字节）及其 ML-DSA 签名，base64 编码。

### 检查
网络和程序正确，类型是它认识的，fee 不低于它的最低要求，未过期，并且是 vault 的下一个 order 编号。

### 模拟
如果程序会拒绝，就什么都不发送，所以坏的 order 不会让 relayer 花一分钱。

### 发送
作为 v1 交易，由 relayer 自己的 Ed25519 wallet 作为付费方签名。程序会把 order 里写明的 fee 付还给 relayer。

</div>

relayer 从不持有任何人的资金，也无法修改 order。它最坏只能不发送，那样其他任何人都可以发送。

## 自己运行一个

```sh
RPC_URL=https://api.devnet.solana.com \
PROGRAM_ID=eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm \
NETWORK=devnet RELAYER_KEY=relayer-keypair.json \
npm run relayer
```

`PORT`（默认 8787）和 `MIN_FEE`（一个 order 至少要付的 lamport，默认 10,000）是可选的。

想在 mainnet 上运行并赚取 order 的 fee，请看 [运行自己的 relayer](./run-relayer)。

## HTTP API

| 请求 | 作用 |
|---|---|
| `GET /health` | 程序、网络、relayer 地址、最低 fee |
| `GET /vault/<public key>` | vault 地址、状态、下一个 order 编号、余额和所需 rent（公钥为 base64） |
| `POST /vault {publicKey}` | 当地址里的 SOL 足够支付 rent 时创建 vault |
| `POST /order {order, signature}` | 检查、模拟并发送签好的 order |
| `POST /rpc {method, params}` | 供页面使用：把读取、模拟和页面自己签名的交易转发到 relayer 的 RPC（公共 mainnet RPC 拒绝浏览器）；其他方法会被拒绝 |
| `GET /mainnet/quote?…` | 供页面使用：由 relayer 向 Jupiter 请求的 swap build 结果 |

在每个路径前加上 `/mainnet` 或 `/devnet` 来选择网络（例如 `GET /mainnet/health`）；不加前缀则为 mainnet。一个 relayer 可以同时服务两个网络，各自有自己的 RPC、程序和密钥（`DEVNET_*` 与 `MAINNET_*` 设置）。

错误以 `{ "error": "…" }` 形式返回，状态码 400，用通俗的话说明（例如 "the vault expects order number 3, this is 2"）。

::: tip
官方 relayer 运行在 `https://relay.brainblox.world`，同时服务两个网络。它还会监视 yard，任何 120 秒内无人执行的 order 都会由它在 order 签名的网络上执行。
:::
