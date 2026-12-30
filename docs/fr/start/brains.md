# Les cerveaux

<p class="sub">Notre propre modèle de chat fait tourner le jeu. Trois autres modèles sont stockés sur Solana.</p>

## Q404 Spark

Notre propre modèle, entraîné de zéro par Brainblox : 10,4 millions de paramètres, un fichier de 20 Mo, du JavaScript pur dans le navigateur. Il répond aux questions sur Brainblox, nomme des personnalités connues de la crypto, dit quand il ne sait pas et lit les ordres de swap. Anglais uniquement. Il est très petit : il peut se tromper, et les fautes de frappe peuvent le dérouter. **Sur Solana mainnet** en 28 928 morceaux, avec un [manifeste](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq).

Le jeu dans le navigateur et le terminal, ainsi que l'Assistant du bunker, l'utilisent.

Lancez-le seul: [Ollama](https://ollama.com/brainblox/q404-spark) · [Hugging Face](https://huggingface.co/brainblox/q404-spark) · [npm](https://www.npmjs.com/package/q404-spark)

```
ollama run brainblox/q404-spark
npx q404-spark "What is Brainblox?"
```

## Brainblox Q404-0.1 <span class="pill live">mainnet</span>

Notre modèle qui lit uniquement les ordres de swap : 3,8 Mo, sur Solana mainnet en 5 218 transactions memo, manifeste signé avec ML-DSA-44. Il prend le relais pour les ordres que Spark ne lit pas, et il est aussi sur [npm et Hugging Face](../developers/q404).

## Modèles ouverts sur Solana

- **Lite** <span class="pill">Edgenet</span>: SmolLM2-135M, 105,5 Mo en 25 746 morceaux sur Edgenet. C'est aussi la [carte Minecraft](../developers/minecraft).
- **Core** <span class="pill">Edgenet</span> <span class="pill devnet">devnet</span>: Qwen3.5-0.8B, 533 Mo en 130 010 morceaux sur Edgenet, et sur devnet, où notre programme vérifie la signature ML-DSA-44 de chaque morceau.

Les deux se lancent depuis le [terminal](./terminal).
