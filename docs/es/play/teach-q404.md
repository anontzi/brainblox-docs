# Teach Q404

<p class="sub">Ayuda a entrenar la próxima versión de nuestro modelo: escribe orders de swap como los dirías, en cualquier idioma, y corrige lo que Q404 entendió mal. 5 XP cada uno.</p>

<Fig src="/video/teach-q404.mp4" poster="/img/teach-read.webp" video caption="Teach Q404, activo en el juego: pulsa Y." />

## Dónde

- En el juego: pulsa **Y**, o **Teach Q404 (Y)** bajo las tareas.
- En la página y la app del bunker: la pestaña **Teach Q404**.

## Cómo

<div class="steps">

### Escribe un order a tu manera
La jerga, las erratas y cualquier idioma son bienvenidos: `swpa ne kee 0.2 sol naar usdc aub`, `échange 0,5 sol en usdc stp`, `tausche 10 usdc gegen eth auf base`.

### Revisa lo que leyó Q404
Q404-0.1 lo lee en tu dispositivo. Pulsa **✓ Q404 got it right**, o corrige los tokens o las cadenas (o marca *This is not a swap order*) y pulsa **Save my fix**.

<Fig src="/img/teach-read.webp" caption="Q404 lee la frase; tú confirmas o corriges." />

### Envía
Los ejemplos se quedan en tu navegador hasta que pulsas **Send**. Entonces cada uno va a Solana Edgenet como memo firmado con ML-DSA (`brainblox teach v1 | {…}`) en un board Teach propio.

</div>

## Reglas

- Los jugadores enseñan **solo lenguaje**: qué es un mensaje y qué tokens y cadenas nombra. Los montos nunca los enseñan los jugadores, así nadie puede enseñarle a Q404 que "0.2" significa 20. Cada order se sigue mostrando completo y se firma con tu PIN antes de que se mueva nada.
- Las direcciones de wallet dentro de una frase se reemplazan por `<address>` antes de guardar nada.
- 140 caracteres como máximo, una frase real, ninguna frase repetida, 30 ejemplos al día.

## Qué pasa con tus ejemplos

Cada nueva versión de Q404 sale con todo su dataset de entrenamiento en Solana mainnet, para que cualquiera pueda comprobar de qué aprendió. Una herramienta lee cada memo teach de Edgenet, aplica las mismas reglas y escribe el dataset con un manifest (sha256 y una raíz de Merkle de sus líneas); cualquier jugador puede obtener la prueba de que su ejemplo está dentro.

::: tip Reinicio de Edgenet
Cada ejemplo también queda guardado en tu navegador. Si el último enviado ya no está en la cadena, el panel lo dice y **Send** los vuelve a poner todos.
:::
