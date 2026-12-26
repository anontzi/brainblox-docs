# Jugar en el navegador

<p class="sub">Abre el juego, elige qué IA reconstruir, deja que cargue desde la cadena, luego apaga internet y juega.</p>

<div class="steps">

### Abre el juego
Ve a [brainblox.world](https://brainblox.world) y pulsa **Run in this browser**.

### Elige un cerebro
Tres tarjetas, la más pequeña primero. Cada una es un modelo guardado en Solana.

<Fig src="/img/three-brains.webp" caption="El selector: Q404 (el nuestro), Lite y Core." />

- **Brainblox Q404-0.1**: 3,8 MB, en Solana mainnet. La página carga `q404.bin` y compara su sha256 con el manifest que nuestra clave ML-DSA-44 firmó en mainnet. Su chat acepta orders de swap.
- **Lite**: SmolLM2-135M, 105,5 MB. Carga rápido y usa poca memoria. La mejor opción en un navegador y en móviles.
- **Core**: Qwen3.5-0.8B, 533 MB. La IA más lista, pero necesita alrededor de 1 GB de memoria.

### Deja que se reconstruya
Para Lite y Core, la página lee cada transacción de la lista del modelo en Solana Edgenet, verifica cada pieza y el sha256 del archivo completo, y carga la IA en la pestaña. Las piezas se guardan en el navegador a medida que llegan: una pestaña cerrada sigue donde se quedó, y la siguiente visita carga la copia guardada en segundos.

### Apaga internet
El juego te pide desconectarte. **Play offline** solo funciona con internet apagado; solo lo vuelves a necesitar para sincronizar la XP.

<Fig src="/img/offline-gate.webp" caption="El modelo y el juego corren en tu ordenador." small />

### Crea tu clave y juega
Antes de la primera partida creas (o recuperas) tu [clave ML-DSA-44](../key/) y eliges un personaje.

<Fig src="/img/character-picker.webp" caption="Elige tu personaje: Toly, Mert, Alon, Cat o Dog." />

</div>

::: tip Reinicio de Edgenet
Solana reinicia Edgenet de vez en cuando. Si la primera pieza ya no está, la página lo dice enseguida, muestra el progreso de la nueva subida y ofrece el [comando de terminal](./terminal). Una copia ya guardada en tu navegador sigue cargando.
:::
