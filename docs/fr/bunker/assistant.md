# Assistant

<p class="sub">Un chat pour les orders de swap. Dites-le avec vos mots ; Brainblox Q404-0.1 le lit sur votre appareil, internet coupé.</p>

## Comment il vous lit

Tapez un order comme `swap 0.2 SOL to USDC` ou `swap 5 USDC to SOL`, ou une phrase libre comme `turn half a sol into usdc`. Q404 sait aussi quand un message demande de l'aide, l'order, une remise à zéro ou la liste des tokens. Les commandes tapées marchent aussi, et `help` les liste toutes : `swap`, `recipient`, `amount`, `flip`, `show`, `review`, `clear`, `tokens`.

Q404 ne fait que proposer : sa lecture passe par le même parseur strict qu'une commande tapée, et l'assistant affiche "I read that as: …" puis demande ce qui manque (par exemple le montant ou le token).

## Du chat au formulaire de swap

Quand l'order est complet, le chat ouvre le [formulaire de swap du Vault](./vault#swap) avec l'order déjà rempli. Vérifiez le prix, signez hors ligne avec votre PIN, puis publiez l'order dans le yard, comme pour un swap rempli à la main. L'assistant ne signe jamais seul. Il explique pourquoi un order est impossible, par exemple une autre chaîne ou un token que le Vault ne détient pas.
