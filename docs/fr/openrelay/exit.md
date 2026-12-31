# Quitter Vault v1 (terminal)

<p class="sub">Vault v1 est retiré progressivement. L'application web passe à Vault v3 ; ensuite v1 n'aura plus de page web. Vos fonds restent les vôtres : retirez-les depuis le terminal quand vous voulez.</p>

## Ce qu'il vous faut

- Vos 24 mots de Vault v1.
- Une adresse de wallet Solana qui recevra tout.
- [Node.js](https://nodejs.org) 20 ou plus récent, et git.

## Lancer

```sh
git clone https://github.com/anontzi/brainblox-openrelay.git
cd brainblox-openrelay
npm install
node tools/exit-v1.mjs
```

Le script demande vos 24 mots (masqués pendant la saisie), puis l'adresse de réception. Il montre ce que contient le vault et ce qui va se passer. Rien n'est envoyé tant que vous n'avez pas tapé `YES`.

## Ce qui se passe

- L'order de fermeture est signé sur votre ordinateur avec votre clé ML-DSA-44. Vos mots et votre clé privée ne sont jamais envoyés ; seuls la clé publique et les orders signés vont au relayer.
- Le SOL (dépôt de rent compris), les USDC et les $BBLX vont à votre adresse.
- Chaque order paie au relayer 0,001 SOL plus 0,1 % du SOL déplacé, et brûle 69 $BBLX.
- Un vault contenant plus d'environ 1 SOL demande plusieurs orders. Le script les signe et les envoie un par un : gardez assez de $BBLX pour 69 par order.

## À savoir

- Avec moins de 69 $BBLX dans le vault, rien n'est brûlé et ces $BBLX restent dedans. Le script vous avertit avant la confirmation.
- Les tokens autres que SOL, USDC et $BBLX envoyés à l'adresse du vault ne sont pas déplacés.
- Le programme est définitif : personne, équipe comprise, ne peut le modifier. Si notre relayer est arrêté, lancez [le vôtre](./run-relayer) et ajoutez `--relayer http://localhost:8787/mainnet`.
- Ne saisissez jamais vos 24 mots sur un site, dans un chat ou un message à quiconque, nous compris.

[exit-v1.mjs](https://github.com/anontzi/brainblox-openrelay/blob/main/tools/exit-v1.mjs) · [github.com/anontzi/brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay)
