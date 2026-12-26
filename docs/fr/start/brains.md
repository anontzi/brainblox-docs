# Les trois cerveaux

<p class="sub">Trois modèles d'IA, tous sur Solana. Vous en choisissez un quand vous jouez dans le navigateur ; le monde est construit avec ses octets.</p>

<Fig src="/img/models-section.webp" caption="Les trois cerveaux sur brainblox.world : Q404 sur mainnet, Lite et Core sur Edgenet, Core aussi sur devnet." />

## Brainblox Q404-0.1 <span class="pill live">mainnet</span>

Notre propre modèle, entraîné uniquement à lire des demandes de swap. Il transforme une phrase libre comme `turn half a sol into usdc pls` en commande comme `swap 0.5 SOL to USDC`, et reconnaît le but d'un message : un swap, de l'aide, afficher l'order, l'effacer, le relire, la liste des tokens, ou autre chose.

| | |
|---|---|
| Fichier | `q404.bin`, 3,77 Mo |
| Paramètres | 3 622 255 (int8 avec une échelle par ligne) |
| Tourne dans | `q404.js`, JavaScript pur, environ 10 ms par message, sur votre appareil |
| Précision | 96,4 % de 2 000 messages de test mis de côté entièrement justes |
| On-chain | Solana mainnet, 5 218 transactions memo, manifest signé avec ML-DSA-44 |
| Licence | Apache-2.0, gardez le fichier NOTICE et le crédit |

Le modèle ne fait que proposer : ce qu'il lit passe par le même parseur strict qu'une commande tapée, et rien n'est signé tant que vous ne le signez pas. Dans le jeu, son monde fait environ un tiers de la taille des autres, et chaque bloc renvoie à sa transaction mainnet sur Solscan.

## Lite : SmolLM2-135M <span class="pill">Edgenet</span>

105,5 Mo en 25 746 morceaux. Se charge vite et demande peu de mémoire ; réponses courtes, en anglais. Le meilleur choix dans un navigateur et sur téléphone. C'est aussi la [map Minecraft](../developers/minecraft).

## Core : Qwen3.5-0.8B <span class="pill">Edgenet</span> <span class="pill devnet">devnet</span>

533 Mo en 130 010 morceaux sur Edgenet. L'IA la plus intelligente, mais elle demande environ 1 Go de mémoire : sur un téléphone, elle peut être lente ou fermer l'onglet. La version terminal utilise toujours celle-ci. Elle est aussi en cours d'upload sur devnet, où notre propre programme vérifie on-chain la signature ML-DSA-44 de chaque morceau.

## Swap en parlant

Dans Lite et Core, Q404 lit d'abord chaque message, sur votre appareil. Un order de swap part vers l'assistant d'orders et tout le flux de swap ; le reste va au modèle de langage. Voir [Discuter avec l'IA](../play/chat).
