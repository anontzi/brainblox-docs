# 在浏览器中玩

<p class="sub">打开游戏，选择要重建的 AI，让它从链上加载，然后断开网络开始游戏。</p>

<div class="steps">

### 打开游戏
前往 [brainblox.world](https://brainblox.world)，点击 **Run in this browser**。

### 选一个大脑
三张卡片，最小的在前。每张都是存储在 Solana 上的模型。

<Fig src="/img/three-brains.webp" caption="选择界面：Q404（我们自己的）、Lite 和 Core。" />

- **Brainblox Q404-0.1**：3.8 MB，在 Solana mainnet 上。页面加载 `q404.bin`，并把它的 sha256 与我们的 ML-DSA-44 密钥在 mainnet 上签名的 manifest 对比。它的聊天可以接收 swap order。
- **Lite**：SmolLM2-135M，105.5 MB。加载快，占用内存少。浏览器和手机上的最佳选择。
- **Core**：Qwen3.5-0.8B，533 MB。更聪明的 AI，但需要大约 1 GB 内存。

### 等它重建
对于 Lite 和 Core，页面会读取 Solana Edgenet 上该模型列表里的每一笔交易，校验每一块以及整个文件的 sha256，然后把 AI 加载到标签页中。每块到达时都会保存在浏览器里，所以关掉的标签页会从中断处继续，下次访问几秒内就能加载保存的副本。

### 断开网络
游戏会请你离线。**Play offline** 只有在断网时才能用；之后只有同步 XP 时才需要再联网。

<Fig src="/img/offline-gate.webp" caption="模型和游戏都在你的电脑上运行。" small />

### 创建密钥并开始
第一次游戏前，你需要创建（或找回）你的 [ML-DSA-44 密钥](../key/)，然后选择角色。

<Fig src="/img/character-picker.webp" caption="选择你的角色：Toly、Mert、Alon、Cat 或 Dog。" />

</div>

::: tip Edgenet 重置
Solana 会不时重置 Edgenet。如果第一块已经不在了，页面会立刻提示，显示重新上传的进度，并提供 [终端命令](./terminal)。已经保存在浏览器里的副本仍然可以加载。
:::
