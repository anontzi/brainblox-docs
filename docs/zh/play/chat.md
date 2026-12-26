# 与 AI 聊天

<p class="sub">按 T。AI 在你自己的设备上运行，中间没有任何服务器。</p>

<Fig src="/img/q404-chat.webp" caption="在游戏里和 Q404 聊天：离线下 swap order。" />

## 在 Lite 和 Core 中

向导就是构成世界的那个模型，在你的电脑上运行。它可以聊任何话题，但这么小的模型经常编造名字和日期，所以有几个问题（Brainblox 是什么、Solana 是什么、谁创建了 Solana、Bitcoin、Ethereum 和 Dogecoin）会直接回答。其他问题交给低温度的模型，并要求它不确定时直说，而不是乱猜。

**聊着天就能 swap：** Q404 会先在你的设备上读取每条消息，大约 10 ms。swap order（"swap 0.2 sol to usdc"，用它能读懂的任何语言）会交给 order 助手，一直带你走到存入资金这一步。其他消息交给语言模型。

## 在 Q404 模式下

聊天就是 order 助手。它读懂 `swp 0.5 solna to usdc on base` 这样的 order，询问缺少的信息，并按和 bunker 相同的步骤完成 swap：

<div class="steps">

### 用 ML-DSA 签名
离线，用你的 PIN。

### 同步
打开网络：order 作为 memo 发送到 Solana Edgenet，你会收到带二维码的存款地址。

### 存入
从你的 wallet 发送存款。

### 再次断网
存款被看到后，聊天会提示你断开网络，同时 1Click 把资金送到你的 wallet。

</div>

<Fig src="/img/q404-swap.webp" caption="聊天中的一次 swap，从 order 到存款。" />
