# Teach Q404

<p class="sub">帮助训练我们模型的下一个版本：用你平时说话的方式、用任何语言写 swap order，并纠正 Q404 的错误。每条 5 XP。</p>

<Fig src="/video/teach-q404.mp4" poster="/img/teach-read.webp" video caption="Teach Q404 已在游戏中上线：按 Y。" />

## 在哪里

- 游戏中：按 **Y**，或点任务下方的 **Teach Q404 (Y)**。
- bunker 页面和应用中：**Teach Q404** 标签页。

## 怎么做

<div class="steps">

### 用你的方式写 order
欢迎俚语、错别字和任何语言：`swpa ne kee 0.2 sol naar usdc aub`、`échange 0,5 sol en usdc stp`、`tausche 10 usdc gegen eth auf base`。

### 检查 Q404 读到了什么
Q404-0.1 在你的设备上读取它。点击 **✓ Q404 got it right**，或者修正 token 或链（或勾选 *This is not a swap order*），然后点击 **Save my fix**。

<Fig src="/img/teach-read.webp" caption="Q404 读取句子；你确认或纠正。" />

### 发送
例句会留在你的浏览器里，直到你点击 **Send**。然后每一条都会作为 ML-DSA 签名的 memo（`brainblox teach v1 | {…}`）发送到 Solana Edgenet 上专属的 Teach board。

</div>

## 规则

- 玩家 **只教语言**：一条消息是什么，提到了哪些 token 和链。金额从不由玩家来教，所以没人能教会 Q404 "0.2" 等于 20。每个 order 在任何资金变动前仍会完整显示，并用你的 PIN 签名。
- 句子中的 wallet 地址在保存前会被替换为 `<address>`。
- 最多 140 个字符，必须是真实句子，不能重复，每天 30 条。

## 你的例句会怎样

Q404 的每个新版本都会把完整训练数据集一起发布到 Solana mainnet，任何人都能查看它学了什么。数据集工具会读取 Edgenet 上的每条 teach memo，应用同样的规则，并写出带 manifest（sha256 以及各行的 Merkle 根）的数据集；任何玩家都能拿到自己例句被收录的证明。

::: tip Edgenet 重置
每条例句也会保存在你的浏览器里。如果最后发送的那条已从链上消失，面板会提示，点击 **Send** 会把它们全部重新发上去。
:::
