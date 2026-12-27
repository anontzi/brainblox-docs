# Vaults

<p class="sub">一个用户，一个 vault：一个由程序拥有、只听你的 ML-DSA-44 密钥的账户。</p>

## 地址

vault 是程序的一个 PDA：`["vault", sha256(your ML-DSA-44 public key)]`。一把密钥只对应一个 vault 地址，而且离线就能算出来，不需要先上链。

## 创建 vault

<div class="steps">

### 向该地址发送 SOL
从任意 wallet，或直接从交易所。按今天的费率，其中约 **0.053 SOL** 会成为 vault 的 rent 押金；关闭 vault 时会退还。vault 创建前发送的 SOL 会被保留。

### 激活
一笔 v1 交易：三个 `GrowVault` 步骤（Solana 允许程序每条指令把账户扩大 10,240 字节，而准备好的密钥有 20,544 字节）加上 `LockVault`，它会永久锁定你的公钥。任何人都可以付这笔钱；如果地址里已经有 rent，付款人只需付交易费。我们的 relayer 会替你完成。

### 使用它
此后每个 order 都只用你的 ML-DSA 密钥签名。

</div>

## 关闭 vault

关闭 order 会把 vault 里的所有资金（包括 rent）发送到你选择的地址，扣除给发送者的 fee。会留下一条 16 字节的记录，保存下一个 order 编号，所以如果同一把密钥再次打开 vault，关闭前签的 order 永远无法执行。一次关闭最多取走 1 SOL 加上 vault 的 rent；如果里面更多，请先转出一部分。

## 费用和 $BBLX 销毁

| | Devnet | Mainnet |
|---|---|---|
| 给执行者的费用 | 0.00001 SOL | 0.001 SOL 加订单发送金额的 0.1% |
| 每个订单销毁 | 无 | 从你的 vault 销毁 69 $BBLX |
| 订单格式 | 版本 1 | 版本 3 |

全部费用归执行订单的人，Brainblox 不收取任何费用。在 mainnet 上，你的 vault 还要存放用于销毁的 $BBLX：激活后立即向你的 vault 地址发送（和 SOL 用同一个地址，钱包会自动放进 vault 的 $BBLX 账户）至少 **690 $BBLX**（够 10 个订单）。剩下 3 个订单或更少时 bunker 会提醒你，充值之前 Send 会等待。关闭会销毁 69，并把剩余的 $BBLX 连同 SOL 一起退回。

vault 里超过一个订单能取的数额（1 SOL）时也能一次关闭：bunker 先为剩余部分签好发送订单，再签关闭订单，全部只需一次 PIN，并按顺序执行。

## USDC 和兑换（mainnet）

在 mainnet 上，vault 除了 SOL 还可以存放 **USDC**，并直接从 vault 通过 **Jupiter** 兑换。用钱包把 SOL、USDC 和 $BBLX 都发到同一个 vault 地址（有些交易所不支持转到程序地址）。

| 兑换 | 去向 |
|---|---|
| SOL ⇄ USDC | 存回你的 vault，或发到任意地址 |
| SOL 或 USDC → 其他任意代币 | 直接发到一个地址 |

bunker 会先向 Jupiter 询价，动态滑点最多 3%，然后你离线签名。order 写明你至少能拿到多少：如果价格跌破这个数，兑换不会执行，vault 里什么都不会转出。order 10 分钟后过期。一个 order 最多兑换 1 SOL 或 100 USDC。

手续费归执行者：0.001 SOL 加上从 vault 转出部分的 0.1%（转出 USDC 时用 USDC 支付；USDC → SOL 时按收到的 SOL 的 0.1%），如果目标地址需要新的代币账户，再加约 0.00075 SOL（按当前费率计算的账户租金）。每个 order 销毁 69 $BBLX。关闭 vault 时 USDC 也会一起退回。

::: danger 保管好你的 24 个单词
没有任何恢复手段。密钥丢失，vault 里的资金也就丢失。
:::
