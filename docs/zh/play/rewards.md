# 奖励

<p class="sub">把持有你 $BBLX 的 Solana wallet 绑定到你的 ML-DSA 密钥。每 4 小时会在随机时刻对你的持仓拍一次快照。</p>

::: warning 这是测试
XP 由玩家自行上报，规则可能会改，没有任何承诺。第一次发放会在 X 上公布最终规则之后进行。
:::

## 绑定 wallet

在 bunker 中（bunker 页面和应用的 **Rewards wallet** 标签页，或游戏 Rewards 终端中的按钮），粘贴持有你 $BBLX 的 Solana wallet 的公开地址，并勾选 "I understand this is for good"。不需要连接 wallet，也不需要在 wallet 里签名：绑定是一条在 Solana Edgenet 上用你的 ML-DSA 密钥签名的 memo。见 [奖励 wallet](../bunker/rewards-wallet)。

一个密钥的第一次绑定有效，一个 wallet 属于第一个绑定它的密钥。

## 奖励如何计算

- 每 4 小时在随机时刻对每个已绑定 wallet 持有的 $BBLX 拍一次快照，并提交到游戏仓库，任何人都可以核对。
- 奖励池充值时，按上次充值以来的全部时间分配：**分数 = √(上次充值以来同步的 XP) × √(这些快照中 $BBLX 的平均持有量)**。玩和持有缺一不可。
- 每份奖励都向下取整到整数 lamport，所以一次充值发出的永远不会超过奖励池。这条规则已在 [Lean 中证明](../developers/lean)。
- 卖出会停止之后的奖励，但已赚到的保留。没有任何东西会过期。
- 奖励直接发到绑定的 wallet；不需要领取。
