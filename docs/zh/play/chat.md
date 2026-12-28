# 与 AI 聊天

<p class="sub">按 T。AI 在你自己的设备上运行，中间没有任何服务器。</p>

<Fig src="/img/q404-chat.webp" caption="在游戏里和 Q404 聊天：离线下 swap order。" />

## 在 Lite 和 Core 中

向导就是构成世界的那个模型，在你的电脑上运行。它可以聊任何话题，但这么小的模型经常编造名字和日期，所以有几个问题（Brainblox 是什么、Solana 是什么、谁创建了 Solana、Bitcoin、Ethereum 和 Dogecoin）会直接回答。其他问题交给低温度的模型，并要求它不确定时直说，而不是乱猜。

**聊着天就能 swap：** Q404 会先在你的设备上读取每条消息，大约 10 ms。swap order（"swap 0.2 sol to usdc"，用它能读懂的任何语言）会交给 order 助手，一直带你走到存入资金这一步。其他消息交给语言模型。

## 在 Q404 模式下

聊天就是 order 助手。它能读懂 `swp 0.5 solna to usdc` 这样的 order，询问缺少的信息，然后打开[Vault 的 swap 表单](../bunker/vault#swap)，带上已填好的 order。你在那里检查价格，用 PIN 离线签名，并把 order 发布到 yard。
