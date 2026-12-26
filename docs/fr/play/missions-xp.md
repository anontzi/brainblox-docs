# Missions et XP

<p class="sub">Les missions s'enchaînent. Chaque mission terminée est un enregistrement d'XP signé avec votre clé ML-DSA : l'XP continue de compter hors ligne.</p>

## Missions

| Mission | Ce que vous faites |
|---|---|
| Find chunk | Trouver un chunk par son sha256 |
| Bug hunt | Abattre 8 glitches, +20 XP |
| Fix the brain | Réparer les blocs rouges (R pour commencer, E pour réparer, X pour quitter) |
| Byte hunt | Trouver un bloc avec une valeur donnée |
| Train | Noter les réponses de l'IA ou en écrire une meilleure |
| Fly | Voler autour du monde |

Chaque glitch abattu donne +1 XP en plus. Les exemples Teach Q404 valent 5 XP chacun.

## Synchroniser

**Sync** envoie un résumé de votre XP sur Solana Edgenet en une transaction signée ML-DSA. Votre XP reste signée dans le navigateur jusqu'à ce que vous appuyiez sur Sync.

Le gas pour Edgenet est gratuit et demandé pour vous : si vous n'en avez pas, Sync le demande d'abord au faucet.

::: info Réinitialisation d'Edgenet
Si Edgenet a été réinitialisé et que votre dernière synchronisation a disparu, le jeu s'en aperçoit une fois en ligne et compte à nouveau chaque enregistrement comme non synchronisé : un seul Sync remet l'XP.
:::

L'XP est déclarée par chaque joueur et signée par sa clé.
