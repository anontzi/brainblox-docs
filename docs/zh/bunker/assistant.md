# Assistant

<p class="sub">在你自己设备上、断网运行的聊天。Q404 Spark 负责对话和读取 swap 订单；Q404-0.1 作为后备。</p>

## 它如何理解你

输入 `swap 0.2 SOL to USDC` 或 `swap 5 USDC to SOL` 这样的 order，或者 `turn half a sol into usdc` 这样的自由说法。Q404 也知道一条消息是在要帮助、查看 order、重置还是要 token 列表。手动输入的命令同样可用，`help` 会列出全部命令：`swap`、`recipient`、`amount`、`flip`、`show`、`review`、`clear`、`tokens`。

Q404 只提供建议：它的理解会经过和手动输入命令相同的严格解析器，助手会显示 "I read that as: …"，并询问缺少的信息（例如数量或 token）。

## 从聊天到 swap 表单

order 填写完整后，聊天会打开[Vault 的 swap 表单](./vault#swap)，并带上已填好的 order。检查价格，用 PIN 离线签名，然后把 order 发布到 yard，步骤和手动填写的 swap 一样。助手从不自行签名。当 order 无法完成时（例如涉及其他链，或 Vault 里没有的 token），它会说明原因。
