# Leaderboard

<p class="sub">每一位把 XP 同步到 Solana Edgenet 的玩家，直接从链上读取。</p>

<Fig src="/img/leaderboard.webp" caption="brainblox.world/leaderboard" />

[Leaderboard](https://brainblox.world/leaderboard) 每 30 秒从链上读取所有同步记录，显示每位玩家的 ML-DSA 地址、奖励 wallet、XP 和最后同步时间，并附有浏览器链接。任何人都能在浏览器中打开同样的列表。

每条 board memo 的副本都保存在游戏仓库的 `archive/board.jsonl` 中，由 GitHub Actions workflow 每 3 小时更新一次，所以 Edgenet 重置不会影响任何数据。
