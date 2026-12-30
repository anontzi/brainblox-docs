# Roadmap

<p class="sub">已上线的、正在构建的和接下来的。包含每一项的完整 roadmap 在 <a href="https://brainblox.world/roadmap">brainblox.world/roadmap</a>。</p>

## 已上线

- **Q404 Spark 已上 Solana 主网**：我们 20 MB 的聊天模型，共 28,928 块；游戏中的每个方块都链接到它的交易。
- **Card hunt** 限时活动，进行中，至 2027 年 1 月 2 日 13:26 UTC：20 张真实的评级收藏卡（包括 Pokémon 卡牌）以 Solana NFT 形式持有，并隐藏在游戏中。集齐某张卡的字母 B R A I N B L O X 即可赢得该卡。需要持有 150 万枚 $BBLX。无需连接钱包：粘贴你的地址，卡牌就会发送到该地址。[开始游戏](https://brainblox.world/play.html)。与 Pokémon 无关联，也未获其认可。
- 在浏览器和终端中游戏，三个大脑都在链上
- 用 ML-DSA-44 密钥和 PIN 进行后量子登录，签名的任务、XP 和 leaderboard
- Bunker：在游戏中、brainblox.world/bunker 上以及独立应用中 swap，带 Assistant
- Brainblox Q404-0.1 上线 mainnet、npm 和 Hugging Face
- **BloxVault 已上线 Solana mainnet**：在 brainblox.world/bunker 持有 SOL、USDC 和 $BBLX，发送、通过 Jupiter swap 以及关闭 vault，并配有任何人都能运行的 [open relay](../openrelay/)
- **BloxVault v2**：每个订单都需要两个签名，一个来自你的 Solana wallet，一个来自你的 ML-DSA-44 密钥。已在 mainnet 上线且不可更改，10 SOL 的 [bounty](https://brainblox.world/bounty) 已开放。支持发送 SOL 和关闭 vault。[GitHub](https://github.com/anontzi/bloxvault-bounty) 同一程序上还有第二个用于 TAO 的赏金 vault。
- Teach Q404、奖励 wallet 和快照
- Minecraft Java 版的 Brainblox Lite
- 可单独使用的 [Lean checks](../developers/lean)
- **devnet 上的 Core**：全部 380,370 块已上传，每块都在我们的程序于链上校验签名后才被接受。

## 正在构建

- **游戏内的 open relay**：在游戏的 bunker 里加入 Vault 终端，使用的就是 bunker 页面上已上线的同一个 vault。[工作原理](../openrelay/)
- **BloxVault v3**：同样的双签名之门，向 DeFi 开放。现在开始做 Percolator 上的 perps 以及私密存取款。v2 保持不变。perps 代码开发中：[brainblox-perps](https://github.com/anontzi/brainblox-perps)，仅本地测试，尚未部署。
- **私密存入和取出**，使用 Privacy Cash：每个 vault 使用新的 wallet，资金通过资金池进出，不会直接从你的主 wallet 转入或转出。设计和第一个模块已完成；下一步用真实 SOL 测试。未经审计。之后会并入 BloxVault v3。
- bunker 里的 **CHECK 终端**。[预览](../developers/check-terminal)

## 计划中

- 奖励发放，在最终规则公布之后
- v3 的下一步：LP farming、借贷、swap、USDC 等。我们也在探索用 Helius (Rings) 做隐私功能
- 其他链（仍在研究）：其他链上的币通过 swap 进出你的 vault。之后我们想研究如何用你在 Solana 上签名的订单来操作其他链上的资产。订单仍在 Solana 上用你的 ML-DSA-44 密钥验证，但存放在其他链上的资产还取决于链与链之间的连接

计划中的项目只是计划，不是承诺。每一项改动都会记录在 [changelog](./changelog) 中。
