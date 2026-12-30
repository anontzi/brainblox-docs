# 链上证明

<p class="sub">Brainblox 背后的一切，你都可以在 Solana 上自己核对。</p>

## 模型

| 模型 | 网络 | 证明 |
|---|---|---|
| Q404 Spark | mainnet | 28,928 块，每块 723 字节，sha256 `cbf89622…1b3be65c8`，[清单交易](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq)；所有 id 在 `q404-spark-txs.json` |
| Brainblox Q404-0.1 | mainnet | 5,218 笔以 "brainblox Q404-0.1" 开头的 memo 交易；用我们的 ML-DSA-44 密钥签名的 [manifest 交易](https://solscan.io/tx/5fhYw9P9RtoXuUikowMg3hkkqe9G8AkadSYB4UYLjoiJokJoxzBPhj4wkYAsrsa2it9ry7AKUKSpGbFbvbwJCYU2)；所有 id 见 `q404-txs.json` |
| Core，Qwen3.5-0.8B Q4_K_M | Edgenet | 130,010 块，每块 4,096 字节，sha256 `bd258782…121dc517`，[第一笔交易](https://explorer.solana.com/tx/599e364f3651f0838c143c204d72926e9f9d2d6288bd4ea2d6fd48e6ef76042f?cluster=custom&customUrl=https%3A%2F%2Fedgenet.solana.com)；所有 id 见 `txs.json` |
| Lite，SmolLM2-135M | Edgenet | 25,746 块，[第一块](https://explorer.solana.com/tx/a1e5a951fdf89263d9b96ff078c6ad9af411fdb20b49107fb408ac3f814185f6?cluster=edgenet)；所有 id 见 `txs-lite.json` |
| devnet 上的 Core | devnet | 全部 380,370 块已上传；ML-DSA-44 签名不通过的块会在链上被拒绝 |

在 Edgenet 上，网络本身会校验每块的 ML-DSA-44 签名（SIMD-0759）。devnet 目前还不接受 ML-DSA 付费方，所以由我们的程序来校验。

## 程序

| 程序 | 网络 | 地址 |
|---|---|---|
| Brainblox PQ（模型分块） | devnet | [`9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL`](https://explorer.solana.com/address/9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL?cluster=devnet) |
| Brainblox open relay（vaults） | devnet | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet) |

两者都通过 Program Metadata 程序发布了 Codama IDL 和 security.txt，所以区块浏览器能用通俗的话显示它们的指令。

## 玩家活动

XP 同步、奖励 wallet 绑定、Teach Q404 例句和 open relay order 都是 Edgenet 上 ML-DSA 签名的 memo，各自在独立的 board 账户上。XP、绑定和 Teach 这几个 board 的副本保存在游戏仓库的 `archive/board.jsonl` 中，每 3 小时更新一次。

::: info 测试网络
Edgenet 和 devnet 可能会被重置。2026-12-23 Edgenet 重置时，模型已用同一把 ML-DSA-44 密钥重新上传。
:::
