# Qu'est-ce que Brainblox

<p class="sub">Un jeu où chaque bloc est un octet d'une vraie IA, stockée sur Solana et signée en post-quantique. Le jeu et l'IA tournent sur votre propre ordinateur, internet coupé si vous le voulez.</p>

<Fig src="/img/landing.webp" caption="brainblox.world" />

## L'idée

Brainblox découpe un fichier de modèle d'IA (un GGUF) en morceaux et met chaque morceau sur Solana, chacun signé avec **ML-DSA-44**, une signature post-quantique standardisée par le NIST (FIPS 204). Dans le jeu, ce modèle devient un monde où **un bloc = un octet**. Le même modèle construit toujours le même monde.

Le chat tourne sur votre appareil : le jeu charge Q404 Spark, vérifie son empreinte, puis vous demande de couper internet.

## Ce qui est on-chain

| | Où | Quoi |
|---|---|---|
| **Q404 Spark** | Solana mainnet | Notre modèle de chat de 20 Mo, 28 928 morceaux et un [manifeste](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq), dans le jeu et le bunker |
| **Brainblox Q404-0.1** | Solana mainnet | Notre propre modèle de 3,8 Mo, 5 218 transactions memo et un manifest signé avec notre clé ML-DSA-44 |
| **Lite** (SmolLM2-135M) | Solana Edgenet | 105,5 Mo en 25 746 morceaux |
| **Core** (Qwen3.5-0.8B) | Solana Edgenet | 533 Mo en 130 010 morceaux |
| **Core sur devnet** | Solana devnet | Les 380 370 morceaux sont en ligne ; chacun est refusé on-chain si sa signature ML-DSA-44 n’est pas valide |

Plus de détails dans [Les trois cerveaux](./brains) et [Preuves on-chain](../developers/on-chain).

## Ce que vous pouvez faire

<div class="cards">
  <a class="card" href="./browser"><span class="ico">🌐</span><b>Jouer dans le navigateur</b><span class="d">Sans installation. Spark se charge et vous jouez.</span></a>
  <a class="card" href="./terminal"><span class="ico">💻</span><b>Jouer depuis le terminal</b><span class="d">Une commande, le modèle complet sur votre ordinateur.</span></a>
  <a class="card" href="../bunker/"><span class="ico">🏚️</span><b>Swap depuis le bunker</b><span class="d">Des orders signés hors ligne avec votre clé ML-DSA.</span></a>
  <a class="card" href="../openrelay/"><span class="ico">🔐</span><b>Vault open relay</b><span class="d">Sur devnet : un vault que seule votre clé peut déplacer.</span></a>
</div>

::: info Réseaux de test
Edgenet et devnet sont des réseaux de test Solana et peuvent être réinitialisés. Q404-0.1 est sur mainnet.
:::
