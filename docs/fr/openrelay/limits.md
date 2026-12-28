# Limites et sécurité

<p class="sub">Pas encore audité. Gardez au plus 1 SOL dans un vault pour l'instant.</p>

> Cette page concerne le premier programme open relay. BloxVault v2 n'a pas de limite par order : voir le [Bounty](./bounty).

## La limite de 1 SOL

- Un order retire au plus **1 SOL** d'un vault, montant et fee compris.
- Une fermeture retire au plus **1 SOL plus le rent du vault** ; un vault qui contient davantage est d'abord vidé avec des orders d'envoi.
- Le programme refuse tout ce qui dépasse (erreur 17, TooBig).

La limite n'empêche personne d'envoyer plus de SOL à un vault, et un bug pourrait la contourner. Le conseil compte donc à lui seul : **gardez au plus 1 SOL dans un vault**, et seulement ce que vous pouvez vous permettre de perdre.

## Ce que peut et ne peut pas faire celui qui envoie votre order

| Ne peut pas | Peut |
|---|---|
| changer le montant, la destination ou le fee | choisir de ne pas l'envoyer, et alors n'importe qui d'autre peut |
| l'exécuter deux fois | gagner le fee que vous avez écrit dans l'order |
| l'utiliser sur un autre vault ou réseau | |
| signer des orders pour votre vault avec une autre clé | |

## Ce que couvrent les tests

23 tests tournent contre le vrai programme : montant, destination ou fee modifiés, compte de destination différent de celui signé, rejeux, orders expirés, orders pour un autre vault, programme ou réseau, signatures d'une autre clé, type inconnu, retrait de plus que ce que contient le vault ou que son rent, la limite de 1 SOL, remplacement de la clé d'un vault, SOL envoyés avant que le vault n'existe, fermeture d'un vault, et anciens orders après fermeture et réouverture d'un vault. Un test de bout en bout sur devnet et Edgenet couvre la création d'un vault, l'envoi, le yard et l'exécution depuis la page.

Pas encore couvert : fuzzing et vérifications formelles des règles d'order.

## Taille des transactions

Un swap est l'order le plus lourd : l'order et sa signature ML-DSA-44 prennent environ 2,7 Ko, et chaque compte de la route Jupiter est écrit en entier, car les transactions v1 n'ont pas d'address lookup tables. Solana limite une transaction v1 à 4 096 octets, donc l'exécutant demande à Jupiter des routes avec peu de comptes, et en redemande avec moins si la transaction reste trop grande. Un swap peut donc prendre une route un peu moins bonne que la meilleure ; le minimum signé reste garanti.

SIMD-0742 porterait la limite v1 à 8 192 octets. Nous avons partagé nos chiffres mainnet dans la [discussion SIMD n° 795](https://github.com/solana-foundation/solana-improvement-documents/discussions/795).

## Clés

Votre clé secrète ML-DSA ne quitte jamais l'appareil qui signe ; le programme ne voit que des clés publiques et des signatures. Il n'y a aucune récupération : gardez vos 24 mots.

Vous avez trouvé un problème ? Ouvrez une issue sans les détails et demandez un moyen privé de les envoyer, ou contactez [@brainbloxsol](https://x.com/brainbloxsol).
