# 运行自己的 relayer

<p class="sub">任何人都可以执行 BloxVault 的 order 并赚取其中的 fee。用你自己的 wallet 从仓库运行 relayer：它会盯着 yard，在 mainnet 上发送每个能执行的 order。</p>

## 你赚什么，付什么

- **你赚取**每个由你成功执行的 order 里写明的 fee：在 mainnet 上是 0.001 SOL 加上 order 发送金额的 0.1%（order 发送 USDC 时以 USDC 支付）。
- **你支付**每笔交易的 Solana 手续费，以及 order 需要但未覆盖的账户 rent：收款方的 token account 由 order 的 fee 覆盖；某个 vault 第一次通过 Pump swap 时，还会创建 Pump 的一个小的买家账户。
- **先到先得。**如果别人先执行了某个 order，你的那笔会在模拟阶段被拒绝，什么都不会发送，所以不花你一分钱。
- **你从不持有任何人的资金。**程序会检查每个 order 的 ML-DSA 签名，只付给你其中写明的 fee。relayer 无法修改 order。

## 你需要什么

- Node.js 20 或更高版本，以及 git。
- 一个**专门给 relayer 用的新 wallet**，放少量 SOL 付手续费（起步 0.05 SOL 就够）。千万不要用你的主 wallet。
- 一个来自 RPC 服务商的 **mainnet RPC URL**。公共 mainnet RPC 有限速，不适合干这个。

## 设置

<div class="steps">

### 获取代码

```sh
git clone https://github.com/anontzi/brainblox-openrelay
cd brainblox-openrelay
npm install
```

### 创建 relayer 的 wallet

```sh
solana-keygen new -o relayer.json
```

从另一个 wallet 给它转一点 SOL。妥善保管 `relayer.json`：它是付手续费、收你所赚 fee 的密钥。

### 在 mainnet 上运行

```sh
MAINNET_RPC_URL=<your mainnet RPC URL> \
MAINNET_PROGRAM_ID=3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743 \
MAINNET_RELAYER_KEY=relayer.json \
MAINNET_SWAPS=1 \
WAIT=0 \
npm run relayer
```

`MAINNET_SWAPS=1` 是必需的：bunker 发出的每个 mainnet order 都是版本 3，没有这个设置 relayer 会拒绝它们。`WAIT=0` 让它一在 yard 看到 order 就执行；官方 relayer 会等 120 秒，所以你会先到。

### 检查

```sh
curl http://localhost:8787/mainnet/health
```

它会显示程序、你的 relayer 地址和最低 fee。每个成功执行的 order 都会记录为 `mainnet: yard order #… executed after …s: <transaction>`。

</div>

## 设置项

| 设置项 | 作用 |
|---|---|
| `MAINNET_RPC_URL`, `MAINNET_PROGRAM_ID` | 你的 RPC 和 BloxVault 程序 |
| `MAINNET_RELAYER_KEY` or `MAINNET_RELAYER_KEY_JSON` | relayer 的 keypair：文件路径，或者对只支持环境变量的主机，填同样的 JSON 数组文本 |
| `MAINNET_SWAPS=1` | 执行版本 3 的 order，bunker 的所有 mainnet order 都是（必需） |
| `WAIT` | order 在 yard 中等待多少秒后由此 relayer 执行（默认 120） |
| `MIN_FEE` | order 至少要付多少 lamport，此 relayer 才会发送（默认 10,000） |
| `PORT` | HTTP 端口（默认 8787） |
| `YARD_WATCH=0` | 关闭 yard 监视，只通过 HTTP 接收 order |
| `JUPITER_API_KEY` | 可选，用于 Jupiter 的 API |
| `DEVNET_RPC_URL`, `DEVNET_PROGRAM_ID`, `DEVNET_RELAYER_KEY` | 同时服务 devnet，使用测试 SOL（程序 `eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`） |

赚 fee 不需要开放 HTTP 端口：yard 监视会自己找到 order。只有想让应用直接把 order 发给你的 relayer 时才需要开放（API 见 [官方 relayer](./relayer)）。

::: tip 尚未审计
BloxVault 在 mainnet 上是经过验证的构建，已最终定版（任何人都无法升级），但尚未审计。relayer 的 wallet 里只放少量 SOL。
:::
