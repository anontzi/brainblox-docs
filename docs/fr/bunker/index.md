# Page et app du bunker

<p class="sub">Le bunker est l'endroit où l'on fait des swaps. Il existe dans le jeu, sur sa propre page brainblox.world/bunker, et comme app.</p>

## Trois endroits, le même code

| | Où | Quoi |
|---|---|---|
| Dans le jeu | Un bunker en béton à environ 100 blocs du départ ; appuyez sur E à la porte | Terminaux Swap et Outbox |
| Page du bunker | [brainblox.world/bunker](https://brainblox.world/bunker) | Onglets : Vault, Assistant, Swap, Rewards wallet, Teach Q404 |
| App du bunker | [brainblox.world/bunker](https://brainblox.world/bunker), installée depuis le navigateur | La même page en app installable qui s'ouvre internet coupé après une première visite, avec la même clé que le jeu |

Les trois signent avec la même clé ML-DSA-44 et utilisent le même code d'orders et de signature.

## La règle d'internet

Les orders sont construits et signés **hors ligne**, envoyés **en ligne**, puis vous repassez **hors ligne**.

<div class="fig-row">
<Fig src="/img/gate-online.webp" caption="En ligne : le formulaire est verrouillé tant que vous n'êtes pas hors ligne." />
<Fig src="/img/gate-signed.webp" caption="Signé hors ligne : il attend que vous activiez internet pour synchroniser." />
</div>

Avant de vous dire de passer hors ligne, le bunker vérifie que tout marche hors ligne (le modèle Q404 est chargé et, dans l'app, chaque fichier est stocké sur votre appareil).

## Pages de cette section

<div class="cards">
  <a class="card" href="./assistant"><b>Assistant</b><span class="d">Dites le swap avec vos mots.</span></a>
  <a class="card" href="./swap"><b>Swap</b><span class="d">Le formulaire manuel et les étapes.</span></a>
  <a class="card" href="./outbox"><b>Outbox</b><span class="d">Les orders signés et leur statut.</span></a>
  <a class="card" href="./rewards-wallet"><b>Wallet de récompenses</b><span class="d">Liez le wallet qui détient vos $BBLX.</span></a>
</div>
