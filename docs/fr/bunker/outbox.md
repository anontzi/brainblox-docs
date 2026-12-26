# Outbox

<p class="sub">Chaque order que vous avez signé, et où il en est.</p>

L'Outbox est le terminal à côté de Swap dans le bunker du jeu. Il liste vos orders signés :

| Statut | Signification |
|---|---|
| Signed · waiting to send | Signé hors ligne, pas encore envoyé. Activez internet et appuyez sur Send |
| Sending… | En cours d'envoi |
| Waiting for your deposit | Envoyé ; l'adresse de dépôt est affichée avec un QR code |
| Deposit seen | 1Click a vu votre dépôt |
| Swapping | 1Click fait le swap |
| Done | Livré au destinataire |
| Deposit too small | Le dépôt était inférieur à ce que demande l'order |
| Refunded | Renvoyé à l'adresse de remboursement |
| Failed | Le swap a échoué |
| Cancelled | Annulé |
| Not sent | L'envoi a échoué ; l'order indique pourquoi |

Une fois le dépôt vu, le swap se termine tout seul côté 1Click : vous pouvez passer hors ligne, et l'Outbox affiche le résultat la prochaine fois que le jeu est en ligne.

L'Outbox a aussi un bouton **Rewards wallet**. Voir [Wallet de récompenses](./rewards-wallet).
