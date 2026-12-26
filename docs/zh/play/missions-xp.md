# 任务与 XP

<p class="sub">任务一个接一个循环。每完成一个任务，就会生成一条用你的 ML-DSA 密钥签名的 XP 记录，所以离线也能继续累积 XP。</p>

## 任务

| 任务 | 要做什么 |
|---|---|
| Find chunk | 根据 sha256 找到一个 chunk |
| Bug hunt | 击落 8 个 glitch，+20 XP |
| Fix the brain | 修复那里的红色方块（R 开始，E 修复，X 退出） |
| Byte hunt | 找到具有指定值的方块 |
| Train | 给 AI 的回答打分或写一个更好的 |
| Fly | 绕着世界飞一圈 |

每击落一个 glitch 额外 +1 XP。Teach Q404 的例句每条 5 XP。

## 同步

**Sync** 用一笔 ML-DSA 签名的交易把你的 XP 汇总发送到 Solana Edgenet。在你点击 Sync 之前，XP 一直以签名形式保存在浏览器里。

**Claim test SOL** 向 Edgenet 水龙头申请 gas；如果你没有 gas，Sync 会先自动申请。

::: info Edgenet 重置
如果 Edgenet 被重置、你上一次同步不见了，游戏联网时会发现，并把每条记录重新算作未同步，所以点一次 Sync 就能找回 XP。
:::

XP 由每位玩家自行上报，并由其密钥签名。
