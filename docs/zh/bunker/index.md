# Bunker 页面与应用

<p class="sub">Bunker 是你进行 swap 的地方。它在游戏里，在独立页面 brainblox.world/bunker 上，也有独立的应用。</p>

## 三个地方，同一套代码

| | 位置 | 内容 |
|---|---|---|
| 游戏中 | 离起点约 100 个方块的混凝土 bunker；在门口按 E | Swap 和 Outbox 终端 |
| Bunker 页面 | [brainblox.world/bunker](https://brainblox.world/bunker) | 标签页：Vault、Assistant、Swap、Rewards wallet、Teach Q404 |
| Bunker 应用 | [brainblox.world/bunker](https://brainblox.world/bunker)，从浏览器安装 | 同一页面的可安装应用，访问一次后断网也能打开 |

三者都用同一把 ML-DSA-44 密钥签名，运行同样的 order 和签名代码。

## 网络规则

order 在 **离线** 时创建并签名，**联网** 时发送，然后你再次 **离线**。

<div class="fig-row">
<Fig src="/img/gate-online.webp" caption="联网时：表单锁定，直到你离线。" />
<Fig src="/img/gate-signed.webp" caption="已离线签名：等你打开网络后同步。" />
</div>

在提示你离线之前，bunker 会检查所有功能都能离线使用（Q404 模型已加载；在应用中，每个文件都已存到你的设备上）。

## 本节页面

<div class="cards">
  <a class="card" href="./assistant"><b>Assistant</b><span class="d">用自己的话说出 swap。</span></a>
  <a class="card" href="./swap"><b>Swap</b><span class="d">手动表单和步骤。</span></a>
  <a class="card" href="./outbox"><b>Outbox</b><span class="d">已签名的 order 及其状态。</span></a>
  <a class="card" href="./rewards-wallet"><b>奖励 wallet</b><span class="d">绑定持有你 $BBLX 的 wallet。</span></a>
</div>
