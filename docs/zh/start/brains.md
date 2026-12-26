# 三个大脑

<p class="sub">三个 AI 模型，都在 Solana 上。在浏览器里玩时你选择其中一个；世界由它的字节构成。</p>

<Fig src="/img/models-section.webp" caption="brainblox.world 上的三个大脑：Q404 在 mainnet，Lite 和 Core 在 Edgenet，Core 也在 devnet。" />

## Brainblox Q404-0.1 <span class="pill live">mainnet</span>

我们自己的模型，只训练来读懂 swap 请求。它把 `turn half a sol into usdc pls` 这样的自由说法变成 `swap 0.5 SOL to USDC` 这样的命令，并判断一条消息的用途：swap、帮助、显示 order、清空、检查、token 列表，或其他。

| | |
|---|---|
| 文件 | `q404.bin`，3.77 MB |
| 参数 | 3,622,255（int8，每行一个缩放值） |
| 运行于 | `q404.js`，纯 JavaScript，每条消息约 10 ms，在你的设备上 |
| 准确率 | 2,000 条预留测试消息中 96.4% 完全正确 |
| 链上 | Solana mainnet，5,218 笔 memo 交易，manifest 由 ML-DSA-44 签名 |
| 许可证 | Apache-2.0，保留 NOTICE 文件和署名 |

这个模型只提供建议：它读到的内容会经过和手动输入命令相同的严格解析器，在你亲自签名之前什么都不会被签名。在游戏里，它的世界大约是其他两个的三分之一大小，每个方块都链接到它在 Solscan 上的 mainnet 交易。

## Lite：SmolLM2-135M <span class="pill">Edgenet</span>

105.5 MB，共 25,746 块。加载快，占用内存少；聊天回答简短，使用英文。浏览器和手机上的最佳选择。它也是 [Minecraft 地图](../developers/minecraft)。

## Core：Qwen3.5-0.8B <span class="pill">Edgenet</span> <span class="pill devnet">devnet</span>

Edgenet 上 533 MB，共 130,010 块。更聪明的 AI，但需要大约 1 GB 内存，所以在手机上可能很慢，甚至导致标签页关闭。终端版始终使用这个模型。它也正在上传到 devnet，在那里由我们自己的程序在链上校验每一块的 ML-DSA-44 签名。

## 聊着天就能 swap

在 Lite 和 Core 中，Q404 会先在你的设备上读取每条消息。swap order 会交给 order 助手并走完整个 swap 流程；其他消息交给语言模型。见 [与 AI 聊天](../play/chat)。
