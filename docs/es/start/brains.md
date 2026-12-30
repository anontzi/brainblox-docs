# Los cerebros

<p class="sub">Nuestro propio modelo de chat mueve el juego. Otros tres modelos están guardados en Solana.</p>

## Q404 Spark

Nuestro propio modelo, entrenado desde cero por Brainblox: 10,4 millones de parámetros, un archivo de 20 MB, JavaScript puro en el navegador. Responde preguntas sobre Brainblox, nombra a personas conocidas del mundo cripto, dice cuando no sabe y lee orders de swap. Solo en inglés. Es muy pequeño: puede equivocarse, y las erratas pueden confundirlo. **En Solana mainnet** en 28.928 piezas, con un [manifest](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq).

Lo usan el juego en el navegador y en la terminal, y el Assistant del bunker.

Ejecútalo por separado: [Ollama](https://ollama.com/brainblox/q404-spark) · [Hugging Face](https://huggingface.co/brainblox/q404-spark) · [npm](https://www.npmjs.com/package/q404-spark)

```
ollama run brainblox/q404-spark
npx q404-spark "What is Brainblox?"
```

## Brainblox Q404-0.1 <span class="pill live">mainnet</span>

Nuestro modelo que solo lee orders de swap: 3,8 MB, en Solana mainnet en 5.218 transacciones memo, con el manifest firmado con ML-DSA-44. Es el respaldo para los orders que Spark no lee, y también está en [npm y Hugging Face](../developers/q404).

## Modelos abiertos en Solana

- **Lite** <span class="pill">Edgenet</span>: SmolLM2-135M, 105,5 MB en 25.746 piezas en Edgenet. También es el [mapa de Minecraft](../developers/minecraft).
- **Core** <span class="pill">Edgenet</span> <span class="pill devnet">devnet</span>: Qwen3.5-0.8B, 533 MB en 130.010 piezas en Edgenet, y en devnet, donde nuestro programa verifica la firma ML-DSA-44 de cada pieza.

Los dos se ejecutan desde la [terminal](./terminal).
