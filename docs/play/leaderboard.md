# Leaderboard

<p class="sub">Every player who synced their XP to Solana Edgenet, read straight from the chain.</p>

<Fig src="/img/leaderboard.webp" caption="brainblox.world/leaderboard" />

The [leaderboard](https://brainblox.world/leaderboard) reads every sync from the chain every 30 seconds and shows each player's ML-DSA address, rewards wallet, XP and last sync, with links to the explorer. Anyone can open the same list on the explorer.

A copy of every board memo is kept in the game repo's `archive/board.jsonl`, updated every 3 hours by a GitHub Actions workflow, so an Edgenet reset changes nothing.
