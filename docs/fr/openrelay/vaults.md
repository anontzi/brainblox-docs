# Vaults

<p class="sub">Un utilisateur, un vault : un compte détenu par le programme qui n'obéit qu'à votre clé ML-DSA-44.</p>

## L'adresse

Un vault est une PDA du programme : `["vault", sha256(your ML-DSA-44 public key)]`. Une clé a exactement une adresse de vault, connue hors ligne, avant que quoi que ce soit ne soit on-chain.

## Créer un vault

<div class="steps">

### Envoyer des SOL à l'adresse
Depuis n'importe quel wallet, ou directement depuis un exchange. Environ **0,053 SOL** devient le dépôt de rent du vault au tarif actuel ; vous le récupérez à la fermeture du vault. Les SOL envoyés avant que le vault n'existe sont conservés.

### Activer
Une transaction v1 : trois étapes `GrowVault` (Solana laisse un programme agrandir un compte de 10 240 octets par instruction, et une clé préparée fait 20 544 octets) et `LockVault`, qui verrouille votre clé publique pour toujours. N'importe qui peut payer ; si l'adresse contient déjà le rent, le payeur ne paie que le fee de transaction. Notre relayer le fait pour vous.

### L'utiliser
Ensuite, chaque order est signé uniquement avec votre clé ML-DSA.

</div>

## Fermer un vault

Un order de fermeture envoie tout ce que contient le vault, rent compris, à l'adresse de votre choix, moins le fee pour celui qui l'envoie. Un enregistrement de 16 octets reste avec le prochain numéro d'order : si la même clé rouvre le vault, les orders signés avant la fermeture ne pourront jamais s'exécuter. Une fermeture prend au plus 1 SOL plus le rent du vault ; envoyez-en d'abord une partie s'il contient davantage.

## Frais et burn de $BBLX

| | Devnet | Mainnet |
|---|---|---|
| Frais pour l'exécuteur | 0,00001 SOL | 0,001 SOL plus 0,1 % de ce que l'ordre envoie |
| Brûlé par ordre | rien | 69 $BBLX de votre vault |
| Format d'ordre | version 1 | version 3 |

Tous les frais vont à celui qui exécute l'ordre ; Brainblox ne prend rien. Sur mainnet, votre vault garde aussi des $BBLX pour les burns : juste après l'activation, envoyez au moins **690 $BBLX** à l'adresse de votre vault, la même que pour les SOL (votre wallet les met dans le compte $BBLX du vault) (assez pour 10 ordres). Le bunker vous prévient quand il reste 3 ordres ou moins, et Send attend que vous rechargiez. Une fermeture brûle 69 et renvoie le reste de vos $BBLX avec les SOL.

Un vault qui contient plus que ce qu'un ordre peut prendre (1 SOL) se ferme aussi en une fois : le bunker signe d'abord des ordres d'envoi pour le reste, puis la fermeture, le tout avec un seul PIN, et ils s'exécutent dans l'ordre.

## USDC et swaps (mainnet)

Sur mainnet, un vault garde des **USDC** en plus des SOL, et échange via **Jupiter** directement depuis le vault. Envoyez SOL, USDC et $BBLX à la même adresse de vault depuis un wallet (certains exchanges n'envoient pas vers des adresses de programme).

| Vous échangez | Ça va |
|---|---|
| SOL ⇄ USDC | dans votre vault, ou vers n'importe quelle adresse |
| SOL ou USDC → n'importe quel autre token | directement vers une adresse |

Le bunker demande d'abord un prix à Jupiter, avec un slippage dynamique de 3 % au plus, puis vous signez hors ligne. L'order indique le minimum que vous recevez : si le prix passe en dessous, le swap ne s'exécute pas et rien ne sort de votre vault. Il expire au bout de 10 minutes. Un order échange au plus 1 SOL ou 100 USDC.

Les frais vont à l'exécuteur : 0,001 SOL plus 0,1 % de ce qui sort du vault (en USDC quand ce sont des USDC ; pour USDC → SOL, 0,1 % des SOL reçus), plus environ 0,00075 SOL (le loyer du compte au tarif actuel) quand l'adresse a besoin d'un nouveau compte token. Chaque order brûle 69 $BBLX. Une fermeture renvoie aussi vos USDC.

::: danger Gardez vos 24 mots
Il n'y a aucune récupération. Si la clé est perdue, ce que contient le vault l'est aussi.
:::
