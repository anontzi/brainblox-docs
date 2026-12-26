# Assistant

<p class="sub">一个用于 swap order 的聊天。用你自己的话说；Brainblox Q404-0.1 在断网状态下在你的设备上读懂它。</p>

## 它如何理解你

输入 `swap 0.2 SOL to USDC` 或 `swap 50 USDC to ETH on Base` 这样的 order，或者 `turn half a sol into usdc` 这样的自由说法。Q404 也知道一条消息是在要帮助、查看 order、重置还是要 token 列表。手动输入的命令同样可用，`help` 会列出全部命令：`swap`、`refund`、`recipient`、`amount`、`flip`、`show`、`clear`、`tokens`。

Q404 只提供建议：它的理解会经过和手动输入命令相同的严格解析器，助手会显示 "I read that as: …"，并询问缺少的信息（收款人和退款地址）。

## 在聊天中完成整个 swap

<div class="steps">

### Order 就绪
order 填完整后，聊天会显示 **Sign with ML-DSA**。

<Fig src="/img/chat-1-ready.webp" caption="聊天中 order 已就绪。" />

### 离线签名
在断网状态下用 PIN 签名。

<Fig src="/img/chat-2-signed.webp" caption="已用 ML-DSA 签名。" />

### 同步并存入
打开网络：order 作为 memo 同步到 Solana Edgenet，你会收到带二维码的存款地址。

<Fig src="/img/chat-3-deposit.webp" caption="带二维码的存款地址。" />

### 再次断网
存款被看到后，聊天会请你断开网络，同时 1Click 完成交付。

<Fig src="/img/chat-4-seen.webp" caption="已看到存款：你可以断网了。" />

</div>

助手会坚持网络规则，并一直提醒你直到你照做。之前签好但还没同步的 order，会在你打开聊天时被继续处理。
