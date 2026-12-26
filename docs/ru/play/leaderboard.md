# Leaderboard

<p class="sub">Все игроки, синхронизировавшие XP в Solana Edgenet, — прямо из блокчейна.</p>

<Fig src="/img/leaderboard.webp" caption="brainblox.world/leaderboard" />

[Leaderboard](https://brainblox.world/leaderboard) читает каждую синхронизацию из блокчейна раз в 30 секунд и показывает для каждого игрока адрес ML-DSA, wallet для наград, XP и последнюю синхронизацию со ссылками на обозреватель. Любой может открыть тот же список в обозревателе.

Копия каждого memo с board хранится в `archive/board.jsonl` репозитория игры и обновляется каждые 3 часа workflow GitHub Actions, так что сброс Edgenet ничего не меняет.
