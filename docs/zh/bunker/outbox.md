# Outbox

<p class="sub">你签名的每个 order，以及它进行到哪一步。</p>

Outbox 是游戏 bunker 中 Swap 旁边的终端。它列出你签名的 order：

| 状态 | 含义 |
|---|---|
| Signed · waiting to send | 已离线签名，尚未发送。打开网络并点击 Send |
| Sending… | 发送中 |
| Waiting for your deposit | 已发送；显示带二维码的存款地址 |
| Deposit seen | 1Click 已看到你的存款 |
| Swapping | 1Click 正在 swap |
| Done | 已交付给收款人 |
| Deposit too small | 存款少于 order 所需 |
| Refunded | 已退回到退款地址 |
| Failed | swap 失败 |
| Cancelled | 已取消 |
| Not sent | 发送出错；order 会说明原因 |

存款被看到后，swap 会在 1Click 那边自动完成，所以你可以断网；下次游戏联网时 Outbox 会显示结果。

Outbox 里也有一个 **Rewards wallet** 按钮。见 [奖励 wallet](./rewards-wallet)。
