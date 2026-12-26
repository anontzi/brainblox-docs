# ML-DSA-44 密钥与 24 个单词

<p class="sub">每位玩家都用后量子 ML-DSA-44 密钥登录。密钥在你的浏览器中生成，永远不会离开浏览器。</p>

## 这是什么

ML-DSA-44 是 NIST 标准化的后量子签名方案（FIPS 204）。你的密钥会签名你的 XP、Teach Q404 例句、奖励 wallet 绑定以及 swap order。在 Solana Edgenet 上，网络本身会校验这些签名。

## 创建密钥

<div class="steps">

### Create my key
第一次游戏前，点击 **Create my key**。密钥在你的浏览器中生成。

### 抄下你的 24 个单词
按顺序写在纸上。任何拿到它们的人都能以你的身份签名；没有它们，浏览器丢了密钥也就丢了。

<Fig src="/img/key-words.webp" caption="第 1 步，共 2 步：抄下你的 24 个单词。" />

### 设置 PIN
6 位 PIN 会在这台设备上锁住密钥。见 [PIN](./pin)。

<Fig src="/img/key-pin.webp" caption="第 2 步，共 2 步：设置 PIN。" />

</div>

::: danger 不是钱包助记词
这 24 个单词是你的 Brainblox 后量子密钥，不是 Solana wallet 助记词：不要把它们输入 Phantom 或任何其他 wallet。
:::

## 找回密钥

在新设备上，或忘记 PIN 时，点击 **I have 24 words** 并按顺序输入。你会得到完全相同的密钥。
