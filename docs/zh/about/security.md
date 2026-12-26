# 安全

<p class="sub">什么在保护你的密钥和资金，以及哪些还不存在。</p>

## 你的密钥

- 你的 ML-DSA-44 密钥在浏览器中生成，永远不会离开浏览器。不会保存到任何服务器。
- 在每台设备上，它只以你的 PIN 加密后的形式保存（AES-GCM，PBKDF2-SHA256，310,000 轮）。见 [PIN](../key/pin)。
- 你的 24 个单词是唯一的备份。它们不是 Solana wallet 助记词：永远不要把它们输入任何 wallet。

## Swap

游戏和 swap relayer 都从不持有你的币。order 用你的 PIN 离线签名，签名前会显示每个字段。

## Open relay

- **未审计。** 单个 order 最多 1 SOL；vault 里最多放 1 SOL。见 [限制与安全](../openrelay/limits)。
- 只有你的 ML-DSA 密钥能动用 vault；发送 order 的人无法修改它。

## 测试网络

Edgenet 和 devnet 是 Solana 的测试网络，可能会被重置。Q404-0.1 在 mainnet 上。

## 报告问题

开一个不含细节的 issue，请求一个私下发送细节的方式，或在 X 上联系 [@brainbloxsol](https://x.com/brainbloxsol)。每个程序也都发布了 security.txt。
