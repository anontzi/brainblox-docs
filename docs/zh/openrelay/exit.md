# 退出 Vault v1（终端）

<p class="sub">Vault v1 正在停用。网页应用将转到 Vault v3，之后 v1 不再有网页。资金仍然属于你：随时可以在终端里取出。</p>

## 需要准备

- Vault v1 的 24 个单词。
- 接收全部资金的 Solana 钱包地址。
- [Node.js](https://nodejs.org) 20 或更高版本，以及 git。

## 运行

```sh
git clone https://github.com/anontzi/brainblox-openrelay.git
cd brainblox-openrelay
npm install
node tools/exit-v1.mjs
```

脚本会先询问 24 个单词（输入时不显示），再询问接收地址，然后显示 vault 中的资产和即将执行的操作。在你输入 `YES` 之前不会发送任何内容。

## 执行过程

- 关闭 order 在你的电脑上用 ML-DSA-44 密钥签名。单词和私钥不会发送到任何地方；relayer 只收到公钥和已签名的 orders。
- SOL（含 rent 押金）、USDC 和 $BBLX 转到你的地址。
- 每个 order 向 relayer 支付 0.001 SOL 加所转 SOL 的 0.1%，并销毁 69 $BBLX。
- 超过约 1 SOL 的 vault 需要多个 order。脚本会依次签名并发送，因此请按每个 order 69 枚准备 $BBLX。

## 须知

- vault 内 $BBLX 少于 69 时不销毁，这些 $BBLX 会留在 vault 中。脚本会在确认前提醒你。
- 别人发到 vault 地址的 SOL、USDC、$BBLX 以外的代币不会转出。
- 程序已定版：任何人（包括团队）都无法修改。如果我们的 relayer 停机，请运行[你自己的](./run-relayer)，并加上 `--relayer http://localhost:8787/mainnet`。
- 不要在任何网站、聊天或消息中向任何人（包括我们）输入这 24 个单词。

[exit-v1.mjs](https://github.com/anontzi/brainblox-openrelay/blob/main/tools/exit-v1.mjs) · [github.com/anontzi/brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay)
