# Open relay 工作原理

<p class="sub">只有你的 ML-DSA 密钥能动用的 vault，以及任何人都能发送的 order。不需要信任任何服务器。 已在 Solana mainnet 上线：打开 <a href="https://brainblox.world/bunker">brainblox.world/bunker</a> 并点击 Vault（<a href="/zh/bunker/vault">分步指南</a>）。在 Network 菜单中选择 Devnet，可用测试 SOL 试用。</p>

<span class="pill live">已在 mainnet 上线</span> <span class="pill devnet">Devnet 可测试</span>

<Fig src="/img/openrelay-flow.webp" caption="完整流程：创建一次 vault，每个 order 都离线签名，用任何方式发送，程序检查一切。" />

## 简而言之

- **你的 vault 只听一把密钥的**：你的 ML-DSA-44 密钥，在创建 vault 时锁定。其他任何人都无法动用你的资金：不是我们，不是 relayer，也不是替你发送交易的人。
- **你离线签名 order。** 一个 order 写明发送多少、发到哪里、给发送者的 fee、order 编号以及何时过期。
- **任何人都能发送它。** 用我们的 relayer 快速上链，或发到 open relay yard，任何人都能用自己的 wallet 执行它并赚取 fee。
- **程序检查一切**，在任何 SOL 移动之前，会拒绝被修改、已用过、已过期或为其他 vault、程序或网络而签的 order。

## 为什么

签好的 order 仍然需要有人把它放上链并支付 Solana 的 Ed25519 交易费。大多数方案靠一台公司服务器来做。有了 open relay：

- 不需要信任的服务器：就算我们的服务器宕机，任何人仍然能发送你的 order
- 没人能拦住你的 order，因为任何人都能执行它
- relayer 无法作弊：改动一个字节签名就会失效
- 执行者能因此赚到一小笔 fee

Solana 原生 ML-DSA 签名（SIMD-0759）已在 Edgenet 上线，预计 2027 年 2 月登陆 mainnet。在那之前，ML-DSA 密钥就是这样在 devnet 和 mainnet 上动用资金的。

## 状态

| | |
|---|---|
| devnet 上的程序 | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet)，已发布 IDL 和 security.txt |
| SDK、relayer、yard、open relay 页面 | 已完成，在 devnet 和 Edgenet 上端到端测试通过 |
| 测试 | 23 个，每种作弊都被拒绝 |
| bunker 页面的 UI | 已在 mainnet 和 devnet 上线（[指南](/zh/bunker/vault)）；接下来是游戏内 |
| Mainnet | 已上线，已验证程序 [`3Uf6QVa2…`](https://solscan.io/account/3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743)：每个订单销毁 69 $BBLX，并付给执行者 0.001 SOL 加 0.1% |
| 审计 | 未审计：单个 order 最多 1 SOL 或 100 USDC |

源码：[github.com/anontzi/brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay)
