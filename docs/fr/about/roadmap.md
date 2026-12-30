# Roadmap

<p class="sub">Ce qui est en ligne, ce qui est en construction et ce qui vient ensuite. La roadmap complète avec chaque élément est sur <a href="https://brainblox.world/roadmap">brainblox.world/roadmap</a>.</p>

## En ligne

- **Q404 Spark sur Solana mainnet** : notre modèle de chat de 20 Mo, 28 928 morceaux ; chaque bloc du jeu renvoie à sa transaction.
- **Card hunt**, un événement limité, en cours jusqu'au 2 janvier 2027, 13:26 UTC : 20 vraies cartes à collectionner gradées, dont des cartes Pokémon, détenues sous forme de NFT sur Solana et cachées dans le jeu. Réunissez les lettres B R A I N B L O X d'une carte pour la gagner. Il faut détenir 1,5 million de $BBLX. Aucune connexion de wallet : vous collez votre adresse et la carte y est envoyée. [Jouer](https://brainblox.world/play.html). Sans affiliation avec Pokémon ni approbation de sa part.
- Jouer dans le navigateur et depuis le terminal, avec les trois cerveaux on-chain
- Connexion post-quantique avec une clé ML-DSA-44 et un PIN, missions signées, XP et leaderboard
- Le bunker : swap dans le jeu, sur brainblox.world/bunker et en app, avec l'Assistant
- Brainblox Q404-0.1 sur mainnet, npm et Hugging Face
- **BloxVault sur Solana mainnet** : garder du SOL, de l'USDC et du $BBLX, envoyer, swapper via Jupiter et fermer depuis brainblox.world/bunker, avec un [open relay](../openrelay/) que chacun peut faire tourner
- **BloxVault v2** : chaque ordre demande deux signatures, celle de votre wallet Solana et celle de votre clé ML-DSA-44. En ligne sur mainnet et définitif, avec le [bounty](https://brainblox.world/bounty) de 10 SOL ouvert. Il envoie des SOL et ferme le vault. [GitHub](https://github.com/anontzi/bloxvault-bounty) Un second vault de bounty, pour le TAO, tourne sur le même programme.
- Teach Q404, le wallet de récompenses et les snapshots
- Brainblox Lite sur Minecraft Java
- [Lean checks](../developers/lean) en outil autonome
- **Core sur devnet** : les 380 370 morceaux sont en ligne, chacun accepté seulement après que notre programme a vérifié sa signature on-chain.

## En construction

- **Open relay dans le jeu** : un terminal Vault dans le bunker du jeu, pour le même vault déjà en ligne sur la page du bunker. [Fonctionnement](../openrelay/)
- **BloxVault v3** : la même porte à deux signatures, ouverte à la DeFi. Démarrage maintenant avec les perps sur Percolator et les dépôts et retraits privés. v2 reste inchangé. Code des perps en cours : [brainblox-perps](https://github.com/anontzi/brainblox-perps), testé en local, non déployé.
- **Dépôts et retraits privés** avec Privacy Cash : chaque vault a un nouveau wallet, et l'argent entre et sort par le pool, jamais directement depuis ou vers votre wallet principal. La conception et un premier module sont prêts ; ensuite un test avec de vrais SOL. Non audité. Ce sera intégré à BloxVault v3.
- **Terminal CHECK** dans le bunker. [Aperçu](../developers/check-terminal)

## Prévu

- Paiement des récompenses, une fois les règles finales annoncées
- Ensuite sur v3 : LP farming, prêts, swaps, USDC et plus. Nous explorons aussi la confidentialité avec Helius (Rings)
- Autres chaînes (encore à l'étude) : les coins d'autres chaînes entrent dans votre vault et en sortent par des swaps. Plus tard, nous voulons étudier comment agir sur d'autres chaînes avec des ordres signés sur Solana. Les ordres sont toujours vérifiés sur Solana avec votre clé ML-DSA-44, mais tout ce qui est détenu sur une autre chaîne dépend aussi du lien entre les chaînes

Les éléments prévus sont des plans, pas des promesses. Chaque changement apparaît dans le [changelog](./changelog).
