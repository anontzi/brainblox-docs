# Chatear con la IA

<p class="sub">Pulsa T. La IA corre en tu propio dispositivo, sin ningún servidor en medio.</p>

<Fig src="/img/q404-chat.webp" caption="Chat con Q404 en el juego: orders de swap, sin conexión." />

## En Lite y Core

El guía es el mismo modelo del que está hecho el mundo, corriendo en tu ordenador. Puede hablar de cualquier cosa, pero un modelo tan pequeño a menudo se inventa nombres y fechas, así que algunas preguntas (qué es Brainblox, qué es Solana, quién creó Solana, Bitcoin, Ethereum y Dogecoin) se responden directamente. Todo lo demás va al modelo con una temperatura baja y la instrucción de decir que no está seguro en vez de adivinar.

**Swap hablando:** Q404 lee primero cada mensaje, en tu dispositivo, en unos 10 ms. Un order de swap ("swap 0.2 sol to usdc", en cualquier idioma que entienda) va al asistente de orders, que lleva el swap hasta el depósito. Lo demás va al modelo de lenguaje.

## En modo Q404

El chat es el asistente de orders. Lee orders como `swp 0.5 solna to usdc`, pregunta lo que falta y abre el [formulario de swap del Vault](../bunker/vault#swap) con el order rellenado. Ahí revisas el precio, firmas sin conexión con tu PIN y publicas el order en el yard.
