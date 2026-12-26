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

::: danger Gardez vos 24 mots
Il n'y a aucune récupération. Si la clé est perdue, ce que contient le vault l'est aussi.
:::
