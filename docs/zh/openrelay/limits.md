# 限制与安全

<p class="sub">尚未审计。目前 vault 里最多只放 1 SOL。</p>

> 本页讲的是第一版 open relay 程序。BloxVault v2 没有单个 order 的上限：见 [Bounty](./bounty)。

## 1 SOL 上限

- 一个 order 最多从 vault 取走 **1 SOL**，金额和 fee 合计。
- 一次关闭最多取走 **1 SOL 加上 vault 自身的 rent**；余额更多的 vault 要先用发送 order 转出。
- 程序会拒绝任何更大的数额（错误 17，TooBig）。

这个上限不能阻止别人往 vault 里转更多 SOL，而且 bug 也可能绕过它。所以这条建议本身就很重要：**vault 里最多放 1 SOL**，并且只放你能承受损失的金额。

## 发送你 order 的人能做什么、不能做什么

| 不能 | 能 |
|---|---|
| 修改金额、目标地址或 fee | 选择不发送，然后其他人可以发送 |
| 执行两次 | 赚取你在 order 里写明的 fee |
| 用在别的 vault 或网络上 | |
| 用另一把密钥为你的 vault 签 order | |

## 测试覆盖了什么

23 个测试针对真实程序运行：修改金额、目标地址或 fee，使用与签名不同的目标账户，重放，过期 order，为其他 vault、程序或网络签的 order，来自其他密钥的签名，未知类型，取走超过 vault 余额或其 rent，1 SOL 上限，替换 vault 的密钥，vault 创建前转入的 SOL，关闭 vault，以及 vault 关闭后再打开时的旧 order。在 devnet 和 Edgenet 上的端到端测试覆盖了创建 vault、发送、yard 和从页面执行。

尚未覆盖：模糊测试（fuzzing）和 order 规则的形式化验证。

## 交易大小

swap 是最大的 order：order 及其 ML-DSA-44 签名约占 2.7 KB，而 Jupiter 路由中的每个账户都要完整写入，因为 v1 交易没有 address lookup tables。Solana 将 v1 交易限制为 4,096 字节，所以执行者会向 Jupiter 请求账户较少的路由，交易仍然过大时再用更少的账户重试。因此 swap 有时走的不是最优路由；签名中的最少到账数仍然有效。

SIMD-0742 提议把 v1 上限提高到 8,192 字节。我们在 [SIMD 讨论 #795](https://github.com/solana-foundation/solana-improvement-documents/discussions/795) 中分享了 mainnet 上的数据。

## 密钥

你的 ML-DSA 私钥永远不会离开签名的设备；程序只看得到公钥和签名。没有任何恢复手段：保管好你的 24 个单词。

发现问题？开一个不含细节的 issue，请求一个私下发送细节的方式，或联系 [@brainbloxsol](https://x.com/brainbloxsol)。
