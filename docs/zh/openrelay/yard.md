# Open relay yard 与页面

<p class="sub">把签好的 order 发布到 Solana Edgenet 上的公开 yard。任何人都能在 open relay 页面上用自己的 wallet 执行它并赚取 fee。 120 秒内没人执行？官方 relayer 会执行它。</p>

## Yard

签好的 order 以 memo 形式发布到 Solana Edgenet：`brainblox openrelay devnet | `（或 `mainnet`） 后面跟着 order 和签名的 base64。这是一笔原生 ML-DSA 交易（SIMD-0759），由 **你自己的 ML-DSA 密钥** 签名并付费：不需要 Ed25519 wallet，也不经过我们的服务器。每条发布都会列出 yard 账户 `sha256("brainblox open relay yard v1")`，所以一次查询就能找到所有 order。

一条发布约 7.4 KB，低于 Edgenet 的 8,192 字节上限，大约消耗 120 万 compute units，因为 memo 程序会检查每个字节。

::: info 为什么用 Edgenet
目前只有 Edgenet 接受由 ML-DSA 密钥签名并付费的交易。你的 order 仍然是离线签名的，资金在你的 vault 所在的网络上移动：在 mainnet（如果你选了 devnet 用测试 SOL 试用，则在 devnet）。等原生 ML-DSA 登陆 mainnet（目标 2027 年 2 月），yard 也可以迁过去。
:::

## 页面

open relay 页面列出 yard 上的 order，并用任何支持 v1 交易签名的 Wallet Standard wallet 执行它们Backpack 和 Jupiter Wallet 都支持签署 v1 交易，装了其中任意一个，页面会立刻显示 **Connect Backpack** 或 **Connect Jupiter Wallet**。Phantom 和 MetaMask 目前只签 legacy 和 v0，而 vault 的 order 需要 v1（约 2.7 KB，超过 v0 的 1,232 字节），所以页面会把它们显示为灰色的“can't sign v1 yet”。没有 v1 钱包时，order 照样会执行：官方 relayer 会在 120 秒内无人执行时接手，任何人也可以用仓库运行自己的 relayer。

<Fig src="/img/openrelay-page.webp" caption="open relay 页面：金额最大的 order 排在前面，任何持有超过 1 SOL 的 vault 都会显示警告。" />

- 尚未执行的 order 排在前面，**金额大的优先**。已执行的 order 仍列在 **Executed** 下；过期的排在最后。
- 状态：**Ready**、**Waiting for an earlier order**、**Executed**、**Expired**。
- **Execute** 会先模拟 order，所以会失败的 order 不会让你的 wallet 签任何东西。然后你的 wallet 签名，你支付 Solana 的费用，程序付给你这个 order 的 fee。
- 如果两个人执行同一个 order，先上链的拿到 fee；另一个会被拒绝，通常在发送之前的检查阶段就被拒绝了。

<Fig src="/img/openrelay-executed.webp" caption="已在 devnet 测试：来自真实 Edgenet yard 的 order，从页面执行并标记为 Executed。" />

## 官方 relayer 还是 open relay？

| | 官方 relayer | Open relay |
|---|---|---|
| 谁来发送 | 我们的 relayer，自动 | 任何人，手动 |
| 速度 | 几秒 | 有人执行时 |
| order 如何传递 | 直接发给 relayer | Edgenet 上的公开 yard |
| 我们的服务器宕机时 | 无法运行 | 仍然运行 |
| 能否扣住你的 order | 能，只要不发送 | 不能，任何人都能发送 |

同一个 order 可以两条路都走；先到的执行，另一个被拒绝。

::: warning 执行前是公开的
yard 上的 order 在执行前就是公开的。正因如此任何人才能执行它们；这不是私密的。Edgenet 可能被重置：届时仍在等待的 order 需要重新发布，而且每个 order 本来就会过期。
:::
