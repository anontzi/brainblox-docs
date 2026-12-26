# Los tres cerebros

<p class="sub">Tres modelos de IA, todos en Solana. Eliges uno cuando juegas en el navegador; el mundo se construye con sus bytes.</p>

<Fig src="/img/models-section.webp" caption="Los tres cerebros en brainblox.world: Q404 en mainnet, Lite y Core en Edgenet, Core también en devnet." />

## Brainblox Q404-0.1 <span class="pill live">mainnet</span>

Nuestro propio modelo, entrenado solo para leer peticiones de swap. Convierte frases libres como `turn half a sol into usdc pls` en un comando como `swap 0.5 SOL to USDC`, y detecta para qué es un mensaje: un swap, ayuda, ver el order, borrarlo, revisarlo, la lista de tokens u otra cosa.

| | |
|---|---|
| Archivo | `q404.bin`, 3,77 MB |
| Parámetros | 3.622.255 (int8 con una escala por fila) |
| Corre en | `q404.js`, JavaScript puro, unos 10 ms por mensaje, en tu dispositivo |
| Precisión | 96,4 % de 2.000 mensajes de prueba reservados totalmente correctos |
| On-chain | Solana mainnet, 5.218 transacciones memo, manifest firmado con ML-DSA-44 |
| Licencia | Apache-2.0, conserva el archivo NOTICE y el crédito |

El modelo solo sugiere: lo que lee pasa por el mismo parser estricto que un comando escrito, y nada se firma hasta que tú lo firmas. En el juego su mundo es más o menos un tercio del tamaño de los otros, y cada bloque enlaza a su transacción de mainnet en Solscan.

## Lite: SmolLM2-135M <span class="pill">Edgenet</span>

105,5 MB en 25.746 piezas. Carga rápido y usa poca memoria; respuestas cortas, en inglés. La mejor opción en un navegador y en móviles. También es el [mapa de Minecraft](../developers/minecraft).

## Core: Qwen3.5-0.8B <span class="pill">Edgenet</span> <span class="pill devnet">devnet</span>

533 MB en 130.010 piezas en Edgenet. La IA más lista, pero necesita alrededor de 1 GB de memoria, así que en un móvil puede ir lenta o cerrar la pestaña. La versión de terminal siempre usa esta. También se está subiendo a devnet, donde nuestro propio programa verifica on-chain la firma ML-DSA-44 de cada pieza.

## Swap hablando

En Lite y Core, Q404 lee primero cada mensaje, en tu dispositivo. Un order de swap va al asistente de orders y a todo el flujo del swap; lo demás va al modelo de lenguaje. Mira [Chatear con la IA](../play/chat).
