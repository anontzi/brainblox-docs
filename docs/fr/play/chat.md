# Discuter avec l'IA

<p class="sub">Appuyez sur T. L'IA tourne sur votre propre appareil, sans serveur entre les deux.</p>

<Fig src="/img/q404-chat.webp" caption="Chat avec Q404 dans le jeu : des orders de swap, hors ligne." />

## Dans Lite et Core

Le guide est le même modèle que celui dont le monde est fait, et il tourne sur votre ordinateur. Il peut parler de tout, mais un modèle aussi petit invente souvent des noms et des dates : quelques questions (ce qu'est Brainblox, ce qu'est Solana, qui a créé Solana, Bitcoin, Ethereum et Dogecoin) reçoivent donc une réponse directe. Tout le reste va au modèle à basse température, avec la consigne de dire qu'il n'est pas sûr plutôt que de deviner.

**Swap en parlant :** Q404 lit d'abord chaque message, sur votre appareil, en environ 10 ms. Un order de swap ("swap 0.2 sol to usdc", dans toute langue qu'il comprend) va à l'assistant d'orders, qui mène le swap jusqu'au dépôt. Le reste va au modèle de langage.

## En mode Q404

Le chat est l'assistant d'orders. Il lit des orders comme `swp 0.5 solna to usdc on base`, demande ce qui manque et mène le swap par les mêmes étapes que le bunker :

<div class="steps">

### Signer avec ML-DSA
Hors ligne, avec votre PIN.

### Synchroniser
Activez internet : l'order part sur Solana Edgenet en memo, et vous recevez une adresse de dépôt avec un QR code.

### Déposer
Envoyez le dépôt depuis votre wallet.

### Repasser hors ligne
Une fois le dépôt vu, le chat vous dit de couper internet pendant que 1Click livre sur votre wallet.

</div>

<Fig src="/img/q404-swap.webp" caption="Un swap dans le chat, de l'order au dépôt." />
