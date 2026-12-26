# Swap

<p class="sub">离线创建 order，用你的 ML-DSA 密钥签名，联网发送，然后从任意 wallet 存入。Brainblox 不收取任何 fee。</p>

## 资产

每条链的原生币及其主要稳定币，以 NEAR Intents 1Click 列出的为准：

| 链 | 资产 |
|---|---|
| Solana | SOL, USDC, USDT |
| Ethereum | ETH, USDC, USDT |
| Base | ETH, USDC |
| BNB Chain | BNB, USDC, USDT |
| Robinhood Chain | ETH, USDG, USDe |

## 步骤

<div class="steps">

### 登录并断网
用和游戏中相同的 ML-DSA-44 密钥登录，然后断开网络。联网时表单是锁定的。

### 填写并签名
选择源链和源 token、目标链和目标 token、金额、收款人和退款地址，然后用 PIN 签名。

<Fig src="/img/gate-offline.webp" caption="离线：创建并签名 order。" />

### 打开网络进行同步
一条 `bbx swap v1 <sha256 of the order>` memo 发送到 Solana Edgenet，由你的密钥签名。swap relayer 检查这条 memo（签名者和 sha256），然后向 1Click 请求带存款地址的报价。

### 存入，然后断网
从任意 wallet 或交易所把准确金额发送到存款地址（手机可以扫描二维码）。1Click 完成 swap 并交付给收款人，或退回到退款地址。存款被看到后，你就可以断网了。

</div>

::: tip 没有人持有你的币
游戏和 swap relayer 都从不持有你的币。只收取 1Click 的 fee。
:::
