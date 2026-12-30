# Qué es Brainblox

<p class="sub">Un juego donde cada bloque es un byte de una IA real, guardada en Solana y firmada en post-cuántico. El juego y la IA corren en tu propio ordenador, con internet apagado si quieres.</p>

<Fig src="/img/landing.webp" caption="brainblox.world" />

## La idea

Brainblox corta un archivo de modelo de IA (un GGUF) en piezas y pone cada pieza en Solana, cada una firmada con **ML-DSA-44**, una firma post-cuántica estandarizada por el NIST (FIPS 204). En el juego, ese modelo se convierte en un mundo donde **un bloque = un byte**. El mismo modelo siempre construye el mismo mundo.

El chat corre en tu dispositivo: el juego carga Q404 Spark, comprueba su huella y luego te pide que apagues internet.

## Qué hay on-chain

| | Dónde | Qué |
|---|---|---|
| **Q404 Spark** | Solana mainnet | Nuestro modelo de chat de 20 MB, 28.928 piezas y un [manifest](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq), corre en el juego y en el bunker |
| **Brainblox Q404-0.1** | Solana mainnet | Nuestro propio modelo de 3,8 MB, 5.218 transacciones memo y un manifest firmado con nuestra clave ML-DSA-44 |
| **Lite** (SmolLM2-135M) | Solana Edgenet | 105,5 MB en 25.746 piezas |
| **Core** (Qwen3.5-0.8B) | Solana Edgenet | 533 MB en 130.010 piezas |
| **Core en devnet** | Solana devnet | Las 380.370 piezas están subidas; cada una se rechaza on-chain si su firma ML-DSA-44 no es válida |

Más sobre cada uno en [Los tres cerebros](./brains) y [Pruebas on-chain](../developers/on-chain).

## Qué puedes hacer

<div class="cards">
  <a class="card" href="./browser"><span class="ico">🌐</span><b>Jugar en el navegador</b><span class="d">Sin instalar. Spark carga y juegas.</span></a>
  <a class="card" href="./terminal"><span class="ico">💻</span><b>Jugar desde la terminal</b><span class="d">Un comando, el modelo completo en tu ordenador.</span></a>
  <a class="card" href="../bunker/"><span class="ico">🏚️</span><b>Swap desde el bunker</b><span class="d">Orders firmados sin conexión con tu clave ML-DSA.</span></a>
  <a class="card" href="../openrelay/"><span class="ico">🔐</span><b>Vault de open relay</b><span class="d">En devnet: un vault que solo tu clave puede mover.</span></a>
</div>

::: info Redes de prueba
Edgenet y devnet son redes de prueba de Solana y pueden reiniciarse. Q404-0.1 está en mainnet.
:::
