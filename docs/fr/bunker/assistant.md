# Assistant

<p class="sub">Un chat pour les orders de swap. Dites-le avec vos mots ; Brainblox Q404-0.1 le lit sur votre appareil, internet coupé.</p>

## Comment il vous lit

Tapez un order comme `swap 0.2 SOL to USDC` ou `swap 50 USDC to ETH on Base`, ou une phrase libre comme `turn half a sol into usdc`. Q404 sait aussi quand un message demande de l'aide, l'order, une remise à zéro ou la liste des tokens. Les commandes tapées marchent aussi, et `help` les liste toutes : `swap`, `refund`, `recipient`, `amount`, `flip`, `show`, `clear`, `tokens`.

Q404 ne fait que proposer : sa lecture passe par le même parseur strict qu'une commande tapée, et l'assistant affiche "I read that as: …" puis demande ce qui manque (le destinataire et l'adresse de remboursement).

## Tout le swap dans le chat

<div class="steps">

### Order prêt
Une fois l'order complet, le chat affiche **Sign with ML-DSA**.

<Fig src="/img/chat-1-ready.webp" caption="Order prêt dans le chat." />

### Signer hors ligne
Signez avec votre PIN, internet coupé.

<Fig src="/img/chat-2-signed.webp" caption="Signé avec ML-DSA." />

### Synchroniser et déposer
Activez internet : l'order est synchronisé en memo sur Solana Edgenet et vous recevez une adresse de dépôt avec un QR code.

<Fig src="/img/chat-3-deposit.webp" caption="Adresse de dépôt avec un QR code." />

### Repasser hors ligne
Une fois le dépôt vu, le chat vous demande de couper internet pendant que 1Click livre.

<Fig src="/img/chat-4-seen.webp" caption="Dépôt vu : vous pouvez passer hors ligne." />

</div>

L'assistant applique la règle d'internet et vous la rappelle jusqu'à ce que vous le fassiez. Un order signé plus tôt et pas encore synchronisé est repris quand vous ouvrez le chat.
