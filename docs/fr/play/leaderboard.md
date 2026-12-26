# Leaderboard

<p class="sub">Chaque joueur qui a synchronisé son XP sur Solana Edgenet, lu directement depuis la chaîne.</p>

<Fig src="/img/leaderboard.webp" caption="brainblox.world/leaderboard" />

Le [leaderboard](https://brainblox.world/leaderboard) lit chaque synchronisation depuis la chaîne toutes les 30 secondes et affiche pour chaque joueur son adresse ML-DSA, son wallet de récompenses, son XP et sa dernière synchronisation, avec des liens vers l'explorateur. Tout le monde peut ouvrir la même liste dans l'explorateur.

Une copie de chaque memo du board est gardée dans `archive/board.jsonl` du repo du jeu, mise à jour toutes les 3 heures par un workflow GitHub Actions : une réinitialisation d'Edgenet ne change rien.
