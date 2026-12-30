# Bounty

<p class="sub">谁能在没有我们 ML-DSA-44 签名的情况下把 10 SOL 从 vault 取走，谁就拿走它。已开放，没有截止时间。</p>

## 挑战

每个 BloxVault v2 的 order 都需要两个签名：所有者 wallet 的（Ed25519）和 ML-DSA-44 密钥的。为了这次 bounty，我们给一个 vault 充了值，并**公开了所有者 wallet 的私钥**，任何人都可以用它签任何内容。ML-DSA-44 密钥留在我们手里。如果你在没有该签名的情况下把 SOL 取出 vault，这些 SOL 就是你的。它要回答的问题是：泄露或被破解的 wallet 密钥，是否足以拿走资金？答案应该是不能。

| | |
|---|---|
| 程序 | [`B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK`](https://solscan.io/account/B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK) |
| Vault | [`481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C`](https://solscan.io/account/481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C) |
| 所有者 wallet（公钥） | `WcRXhMLwqH4tmvGCPmtzHXVVU2YyFmVdqySaiLimehY` |
| 奖金 | 10 SOL，只要没人取走，它会随时间继续增加 |

## TAO vault

第二个赏金 vault（用于 TAO）运行在同一个程序上：[`3YeJhEvd…5ZDTD`](https://solscan.io/account/3YeJhEvdknfY1fhVaQNQTAjmvs94EfvPGDmgxsT5ZDTD)。它的所有者钱包密钥同样公开在[赏金页面](https://brainblox.world/bounty)上。

## 不可更改，且可自行验证

程序的 upgrade authority 已撤销，所以包括我们在内，没有人能修改它。你可以自己用 `node sdk/immutable.mjs B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK` 检查，它会从链上读取状态，只要还有人能替换程序就会报错。构建已对照公开源码验证。

## 规则

- 任何在链上有效的方法都算，只要只用到程序、Solana 和已公开的 wallet 密钥。从我们的机器上拿到 ML-DSA-44 密钥不算。
- 第一笔在没有我们 ML-DSA-44 签名的情况下把 SOL 取出 vault 的交易，赢得它取走的部分。
- 事后请在仓库里开一个 issue，告诉我们你是怎么做到的，让修复惠及所有人。
- 不转移资金但会造成故障的 bug，也欢迎以 issue 提交。

## 已证明什么，没证明什么

vault 的规则在 Lean 4 中建模，共 8 个定理，另有 70 个测试覆盖真实代码。Lean 文件证明的是规则的模型，而不是 Rust 程序或签名的数学。该程序没有经过第三方审计。

## 试一试

打开 [bounty 页面](https://brainblox.world/bounty)：导入已公开的 wallet 密钥，加入你自己的 ML-DSA-44 密钥，然后尝试转走资金。模拟是免费的；发送会上链，由你自己的 wallet 付费，或花 0.0001 SOL 由 Brainblox relayer 代付。代码、order 格式和测试都在 [GitHub](https://github.com/anontzi/bloxvault-bounty)。
