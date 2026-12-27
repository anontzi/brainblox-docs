# Mainnet 上的 Vault

<p class="sub">你在 Solana mainnet 上的 BloxVault，一步一步来：创建、充值、发送、swap、关闭。每个 order 都用你的 ML-DSA-44 密钥离线签名，只有这个密钥能动用 vault。</p>

## 开始之前

- 打开 [brainblox.world/bunker](https://brainblox.world/bunker)，用你的 PIN 登录。它和游戏里是同一个 ML-DSA-44 密钥：一个密钥，一个 vault。
- 点右上角的 **Vault**。旁边的 **Network** 菜单显示 **Mainnet**。想先用测试 SOL 试一遍，就在那里选 Devnet。
- 准备一个有少量 SOL 和至少 690 $BBLX 的 wallet。

## 创建你的 vault

<div class="steps">

### 向 vault 地址发送 SOL
Vault 会显示你的 vault 地址和二维码。从任意 wallet 向它发送至少 **0.069 SOL**。其中约 **0.053 SOL** 会成为 vault 的 rent 押金（见[为什么要 rent](#为什么要-rent-押金)），关闭 vault 时退还。

<Fig src="/img/vault-make.webp" caption="你的 vault 地址和需要发送的数量。" />

### 激活
地址里的余额够了之后，点 **Activate my vault**。你的 ML-DSA 公钥会被永久锁进 vault。交易手续费由我们的 relayer 支付，你不需要别的东西。

<Fig src="/img/vault-activate.webp" caption="可以激活了。" />

### 存入用于销毁的 $BBLX
向**同一个 vault 地址**发送至少 **690 $BBLX**（wallet 会自动放进 vault 自己的 $BBLX 账户）。每个 order 销毁 69 $BBLX，所以 690 够 10 个 order。剩 3 个 order 或更少时 Vault 会提醒你，Send 会等你充值后再开放。

<Fig src="/img/vault-open.webp" caption="已开启的 vault：可用 SOL、USDC 和 $BBLX。" />

</div>

SOL、USDC 和 $BBLX 都发到同一个 vault 地址。请从 wallet 发送：有些交易所不支持向程序地址转账。

## Swap

<div class="steps">

### 选择换出和换入
点 **Swap**。选择 SOL 或 USDC 和数量，再选想要的 token 和去向。SOL ⇄ USDC 可以进你的 vault，也可以发到任意地址；SOL 或 USDC 换成其他 token 会直接发到某个地址。

### 获取价格
**Get the price** 会向 Jupiter 询价。slippage 自动设置，最多 3%。order 里写明你最少能拿到多少：如果价格越过这个值，swap 不会执行，vault 里什么都不会转出。如果 Jupiter 找不到从 USDC 到你所选 token 的路线（比如 USDC 到 $BBLX，它只和 SOL 交易），bunker 会提示你：先 swap USDC → SOL，再 SOL → 那个 token。

<Fig src="/img/vault-swap-price.webp" caption="Jupiter 的价格、最少到账和手续费。" />

### 断网后用 PIN 签名
关掉网络（关 Wi-Fi 或开飞行模式）再签名。你的密钥从不接触网络。

<Fig src="/img/vault-swap-pin.webp" caption="离线签名。" />

### 重新联网：发布到 yard
打开网络，点 **Post to the yard**。order 会用同一个密钥签名后发到 Solana Edgenet 上的 open relay yard。任何人都可以在 [open relay 页面](https://brainblox.world/openrelay)执行它并赚取手续费；如果 120 秒内没人执行，我们的 relayer 会执行。swap order 在签名 10 分钟后过期。 如果 Edgenet 繁忙，bunker 会自动重试几次；如果仍然发不出去，稍后再按一次 **Post to the yard**。你的订单仍然是签好的，发两次也没有关系。

<Fig src="/img/vault-yard.webp" caption="在 yard 里：任何人都可以执行。" />

</div>

<Fig src="/img/vault-swapped.webp" caption="完成：USDC 已进入 vault。" />

## 发送

点 **Send**，选 SOL 或 USDC，填地址和数量。用 PIN 离线签名，然后和 swap 一样发布到 yard。发送或关闭 order 在签名一小时后过期，任何人都不能修改它的地址、数量或手续费。

<Fig src="/img/vault-send-usdc.webp" caption="向某个地址发送 USDC。" />

## 关闭

**Close vault** 会把所有东西退回到你选的地址：全部 SOL（包括 rent 押金）、全部 USDC，以及销毁最后 69 个之后剩下的 $BBLX。一次关闭最多转出 1 SOL 加 rent；如果 vault 里更多，bunker 会先签好把剩余部分发出去的发送 order，再签关闭，全部只需输一次 PIN，并按顺序执行。

<Fig src="/img/vault-close.webp" caption="关闭：选择所有东西的去向。" />

以后同一个密钥可以重新打开 vault：向同一地址发送 SOL 并激活。关闭前签过的 order 永远无法执行。

## 手续费

全部手续费归执行 order 的人。Brainblox 不收任何费用。执行者还要支付 Solana 的交易费。

| Order | 给执行者的手续费 | 销毁 |
|---|---|---|
| 发送 SOL | 0.001 SOL + 发送 SOL 的 0.1% | 69 $BBLX |
| 发送 USDC | 0.001 SOL + 发送 USDC 的 0.1%，以 USDC 支付 | 69 $BBLX |
| Swap SOL → USDC 或任意 token | 0.001 SOL + 兑换 SOL 的 0.1% | 69 $BBLX |
| Swap USDC → SOL | 0.001 SOL + 最少到账 SOL 的 0.1% | 69 $BBLX |
| Swap USDC → 其他 token | 0.001 SOL + 兑换 USDC 的 0.1%，以 USDC 支付 | 69 $BBLX |
| 关闭 | 0.001 SOL + 转出 SOL（不含 rent）的 0.1% | 69 $BBLX |

如果收款地址还没有该 token 的账户，执行者会创建一个，手续费会包含这部分：大约多 **0.00075 SOL**。bunker 会在你签名前显示每一项费用。

例子：在 vault 内把 0.1 SOL swap 成 USDC，手续费 0.0011 SOL，销毁 69 $BBLX。

## 为什么要 rent 押金

Solana 只会保留余额不低于其大小对应最低额度的账户，这个最低额度叫 rent。vault 会把你的 ML-DSA-44 公钥存在链上（约 20 KB），所以按现在的费率，它的最低额度约为 **0.053 SOL**。这部分 SOL 作为押金留在 vault 里，不是手续费：vault 开启期间不能花，关闭时会和其他资产一起退还给你。

## 限制

| | |
|---|---|
| 单个 order | 最多 1 SOL 或 100 USDC，含手续费 |
| 一次关闭 | 最多 1 SOL 加 rent（更大的 vault 分多个 order 关闭，只需一次 PIN） |
| Slippage | 按 Jupiter 的价格设置，最多 3% |
| Swap order | 签名 10 分钟后过期 |
| 发送或关闭 order | 签名一小时后过期 |
| 进入 vault | 只有 SOL、USDC 和 $BBLX；其他 token 直接发到地址 |

::: warning 尚未审计
该程序是 Solana mainnet 上的 verified build（[`3Uf6QVa2…`](https://solscan.io/account/3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743)），但尚未审计。请只放小额资金。它也已最终定版：其 upgrade authority 已被[撤销](https://solscan.io/tx/5KesMnJJwJv5CbUb6wSENCy1ZKR4gCn3E9Qc5Z4trvU7qGyTJ65qtqCuFRkkXU9pe8CV4VoqPPnaM18dSRd4af6u)，任何人（包括团队）都无法再修改它。
:::

::: danger 保管好你的 24 个单词
没有任何恢复方式。密钥丢了，vault 里的资产也就丢了。
:::

了解更多原理：[Vaults](../openrelay/vaults)、[Orders](../openrelay/orders)、[Open relay yard 与页面](../openrelay/yard)。
