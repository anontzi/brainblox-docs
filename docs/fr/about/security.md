# Sécurité

<p class="sub">Ce qui protège votre clé et vos fonds, et ce qui n'existe pas encore.</p>

## Votre clé

- Votre clé ML-DSA-44 est créée dans votre navigateur et n'en sort jamais. Rien n'est enregistré sur un serveur.
- Sur chaque appareil, elle n'est stockée que chiffrée avec votre PIN (AES-GCM, PBKDF2-SHA256, 310 000 itérations). Voir [PIN](../key/pin).
- Vos 24 mots sont la seule sauvegarde. Ce n'est pas une phrase de wallet Solana : ne les mettez jamais dans un wallet.

## Swaps

Ni le jeu ni le relayer de swap ne détiennent jamais vos coins. Les orders sont signés hors ligne avec votre PIN et chaque champ est affiché avant que vous signiez.

## Open relay

- **Non audité.** Un order prend au plus 1 SOL ; gardez au plus 1 SOL dans un vault. Voir [Limites et sécurité](../openrelay/limits).
- Seule votre clé ML-DSA peut déplacer un vault ; celui qui envoie un order ne peut pas le modifier.

## Réseaux de test

Edgenet et devnet sont des réseaux de test Solana et peuvent être réinitialisés. Q404-0.1 est sur mainnet.

## Signaler un problème

Ouvrez une issue sans les détails et demandez un moyen privé de les envoyer, ou contactez [@brainbloxsol](https://x.com/brainbloxsol) sur X. Chaque programme publie aussi un security.txt.
