# Leaderboard

<p class="sub">Cada jugador que sincronizó su XP en Solana Edgenet, leído directamente de la cadena.</p>

<Fig src="/img/leaderboard.webp" caption="brainblox.world/leaderboard" />

El [leaderboard](https://brainblox.world/leaderboard) lee cada sincronización de la cadena cada 30 segundos y muestra la dirección ML-DSA de cada jugador, su wallet de recompensas, su XP y su última sincronización, con enlaces al explorador. Cualquiera puede abrir la misma lista en el explorador.

Una copia de cada memo del board se guarda en `archive/board.jsonl` del repo del juego, actualizada cada 3 horas por un workflow de GitHub Actions, así que un reinicio de Edgenet no cambia nada.
