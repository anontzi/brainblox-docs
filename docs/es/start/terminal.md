# Jugar desde la terminal

<p class="sub">Un comando ejecuta el juego con Q404 Spark en tu propio ordenador, en macOS o Linux.</p>

<div class="steps">

### Ejecuta el comando

```sh
curl -fsSL https://brainblox.world/play.sh | bash
```

Necesita Node.js 20 o superior. Pone el juego en `~/brainblox` y abre `http://localhost:8000`.

### Apaga internet
Antes de empezar la partida te pide desconectarte, igual que en el navegador.

### Usa la misma clave
La versión de terminal tiene su propio almacenamiento, así que empieza sin clave. Pulsa **I have 24 words** y escribe las palabras de la clave que ya usas. Mira [La misma clave en todas partes](../key/same-key).

</div>

## O ejecuta un modelo abierto

Core y Lite corren con llama.cpp (en Mac el script lo instala con Homebrew). El modelo se descarga una sola vez.

```sh
curl -fsSL https://brainblox.world/play-llm.sh | bash            # Core: Qwen3.5-0.8B, 533 MB
curl -fsSL https://brainblox.world/play-llm.sh | bash -s lite    # Lite: SmolLM2-135M, 105 MB
```
