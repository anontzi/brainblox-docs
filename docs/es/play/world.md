# El mundo

<p class="sub">Un bloque es un byte del modelo. El mismo archivo siempre construye el mismo mundo.</p>

<Fig src="/img/q404-world.webp" caption="Un mundo construido con los bytes de Q404." />

## Cómo los bytes se vuelven bloques

- El archivo del modelo se corta en **chunks**, colocados en cuadrícula con caminos entre ellos.
- El **color** de un byte sale de su valor: el primer dígito hexadecimal elige el tono, el segundo la luminosidad. Los bytes cero son grises.
- La **altura** de un bloque crece con algunos valores, para que el mundo tenga relieve.
- Un **cartel** delante de cada chunk dice qué piezas on-chain contiene.

## De qué transacción viene un bloque

Apunta a un bloque: la tarjeta muestra su número de pieza y el id de transacción. Pulsa **O** (en un móvil, toca la tarjeta del bloque) para abrir esa transacción en el explorador de Solana. Necesita internet, así que solo funciona en línea.

Esto solo se muestra si el sha256 de todo el modelo cargado coincide con el que está on-chain. Cualquier otro archivo muestra "Not the file on chain".

## Aspecto

La pantalla de inicio tiene un selector **Look**: **V2 High**, **V2 Lite** o **Classic**. V2 solo cambia cómo se ve el mundo: cielo y nubes, luz del sol y sombras suaves, ríos con orillas de césped entre los chunks, puentes de madera, árboles, natación, y el bunker dibujado como un pequeño cuartel. El juego es el mismo en los tres. `?look=high|lite|classic` en la dirección también lo cambia; los móviles empiezan en Lite.

## Glitches

Glitches rosas saltan cerca de ti; nunca te hacen daño. Cada glitch derribado da +1 XP. Los disparos van donde está la mira.

## El bunker

Un bunker de hormigón está a unos 100 bloques del inicio. Pulsa **E** en la puerta para bajar a la sala, donde están las terminales Swap y Rewards. Mira [Bunker](../bunker/).
