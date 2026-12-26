# PIN

<p class="sub">Tu clave se bloquea en cada dispositivo con un PIN de 6 dígitos. Para volver solo necesitas el PIN.</p>

## Cómo se guarda

La seed de la clave solo se guarda cifrada: AES-GCM con una clave derivada de tu PIN mediante PBKDF2-SHA256 (310.000 rondas, sal aleatoria). Tus 24 palabras son la copia de seguridad para un dispositivo nuevo o un PIN olvidado.

## Cuándo lo pide

- Al **entrar** en este dispositivo.
- En **cada firma DeFi**, aunque hayas entrado: hoy es firmar un order de swap, en el juego y en la página del bunker.
- Sincronizar la XP **no** lo pide.

<Fig src="/img/pin-sign.webp" caption="Firmar un order de swap vuelve a pedir tu PIN." />

## PIN incorrectos

Un PIN incorrecto no firma nada. Tras 5 PIN incorrectos hay una espera que se duplica con cada fallo más. ¿Lo olvidaste? Entra con tus 24 palabras y elige un PIN nuevo.

Cada lugar que usas (el navegador, la versión de terminal, la app del bunker) tiene su propio PIN. Pueden ser iguales o distintos: la clave sale de las 24 palabras, no del PIN.
