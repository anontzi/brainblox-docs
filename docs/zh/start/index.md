# 什么是 Brainblox

<p class="sub">一个游戏：每个方块都是一个真实 AI 的一个字节，这个 AI 存储在 Solana 上并带有后量子签名。游戏和 AI 都在你自己的电脑上运行，你愿意的话可以完全断网。</p>

<Fig src="/img/landing.webp" caption="brainblox.world" />

## 核心想法

Brainblox 把一个 AI 模型文件（GGUF）切成许多小块，把每一块都放到 Solana 上，每块都用 **ML-DSA-44** 签名。ML-DSA-44 是 NIST 标准化的后量子签名（FIPS 204）。在游戏里，这个模型变成一个 **一个方块 = 一个字节** 的世界。同一个模型总是生成同一个世界。

聊天在你自己的设备上运行：游戏加载 Q404 Spark，校验指纹，然后请你断网。

## 链上有什么

| | 位置 | 内容 |
|---|---|---|
| **Q404 Spark** | Solana mainnet | 我们 20 MB 的聊天模型，28,928 块加一份[清单](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq)，运行在游戏和地堡中 |
| **Brainblox Q404-0.1** | Solana mainnet | 我们自己的 3.8 MB 模型，5,218 笔 memo 交易，以及用我们的 ML-DSA-44 密钥签名的 manifest |
| **Lite**（SmolLM2-135M） | Solana Edgenet | 105.5 MB，共 25,746 块 |
| **Core**（Qwen3.5-0.8B） | Solana Edgenet | 533 MB，共 130,010 块 |
| **devnet 上的 Core** | Solana devnet | 全部 380,370 块已上传；ML-DSA-44 签名不通过的块会在链上被拒绝 |

详见 [三个大脑](./brains) 和 [链上证明](../developers/on-chain)。

## 你可以做什么

<div class="cards">
  <a class="card" href="./browser"><span class="ico">🌐</span><b>在浏览器中玩</b><span class="d">无需安装。Spark 加载完即可开玩。</span></a>
  <a class="card" href="./terminal"><span class="ico">💻</span><b>在终端中玩</b><span class="d">一条命令，完整模型跑在你的电脑上。</span></a>
  <a class="card" href="../bunker/"><span class="ico">🏚️</span><b>在 bunker 里 swap</b><span class="d">用 ML-DSA 密钥离线签名的 order。</span></a>
  <a class="card" href="../openrelay/"><span class="ico">🔐</span><b>Open relay vault</b><span class="d">在 devnet 上：只有你的密钥能动用的 vault。</span></a>
</div>

::: info 测试网络
Edgenet 和 devnet 是 Solana 的测试网络，可能会被重置。Q404-0.1 在 mainnet 上。
:::
