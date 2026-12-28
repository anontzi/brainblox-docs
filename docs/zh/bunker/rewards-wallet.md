# 奖励 wallet

<p class="sub">把持有你 $BBLX 的 Solana wallet 的公开地址绑定到你的 ML-DSA 密钥。一条 memo，无需连接 wallet。</p>

<Fig src="/img/rewards-bind.webp" caption="Rewards wallet 标签页。" small />

<div class="steps">

### 打开它
bunker 页面和应用的 **Rewards wallet** 标签页，或游戏 Rewards 终端中的按钮。

### 粘贴你的 wallet 地址
持有你 $BBLX 的 Solana wallet 的公开地址，并勾选 "I understand this is for good"。

### 永久绑定
你必须联网。绑定是一条 memo：`brainblox bind | wallet <address> | ML-DSA-44`，用你的 ML-DSA 密钥签名并发送到 Solana Edgenet。

</div>

奖励只会发到绑定的地址，所以绑定别人的地址得不到任何好处。一个密钥的第一次绑定有效，一个 wallet 属于第一个绑定它的密钥。

::: info 有人先绑定了你的 wallet？
在 Solana mainnet 上从该 wallet 向它自己发送 0 SOL，附带 memo `brainblox bind <your ML-DSA address>`。这证明 wallet 是你的，奖励脚本会以此为准。
:::

奖励如何计算：[奖励](../play/rewards)。
