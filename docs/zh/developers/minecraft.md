# Minecraft 中的 Brainblox

<p class="sub">把 Lite 模型做成 Minecraft Java 世界：一个方块就是一个字节。一个小 mod 让你可以和 AI 聊天，并查到任何方块背后的交易。</p>

<Fig src="/img/minecraft-tx.webp" caption="对方块使用 /tx 会显示它的字节、分块，以及它来自的 Solana Edgenet 交易。" />

::: info 粉丝项目
不是 Minecraft 官方产品。未经 Mojang 或 Microsoft 批准，也与它们无关。你需要拥有自己的 Minecraft: Java Edition。
:::

## 安装

先退出 Minecraft 启动器（启动器打开时命令会拒绝运行），并确保有 Node.js 20 或更新版本。

<Tabs :labels="['macOS 和 Linux', 'Windows']">
<Tab>

```sh
curl -fsSL https://raw.githubusercontent.com/anontzi/brainblox-minecraft/main/install.sh | bash
```

</Tab>
<Tab>

```powershell
irm https://raw.githubusercontent.com/anontzi/brainblox-minecraft/main/install.ps1 | iex
```

</Tab>
</Tabs>

它会为 Minecraft 1.21.4 安装 Fabric Loader 并创建独立的 **Brainblox** 配置（不会动你的其他世界和 mod），加入 Fabric API 和聊天 mod，下载 **Brainblox Lite** 世界，并在你的电脑上启动 AI。

然后：启动器 → **Brainblox** 配置 → Play → Singleplayer → **Brainblox Lite**。

## 命令

| 命令 | 作用 |
|---|---|
| `/ask <question>` | 向你电脑上运行的 AI 提问；会附带最近四组问答，所以可以追问 |
| `/tx` | 你看着的方块是模型的哪个字节，以及它的 Edgenet 交易链接 |

## 世界

SmolLM2-135M 的 105,454,432 个字节，切成 320 × 288 字节的 chunk，中间铺着石头路，总共约 11,090 × 10,002 个方块。颜色和高度来自每个字节，和游戏里一样。创造模式，和平，永远白天。

分步指南和源码：[github.com/anontzi/brainblox-minecraft](https://github.com/anontzi/brainblox-minecraft)
