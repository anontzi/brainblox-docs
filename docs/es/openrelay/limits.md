# Límites y seguridad

<p class="sub">Aún sin auditar. De momento, guarda como máximo 1 SOL en un vault.</p>

> Esta página trata del primer programa open relay. BloxVault v2 no tiene límite por order: mira el [Bounty](./bounty).

## El límite de 1 SOL

- Un order saca como máximo **1 SOL** de un vault, monto y fee juntos.
- Un cierre saca como máximo **1 SOL más el rent del propio vault**; un vault con más se vacía antes con orders de envío.
- El programa rechaza cualquier cosa mayor (error 17, TooBig).

El límite no impide que alguien envíe más SOL a un vault, y un bug podría saltárselo. Por eso el consejo importa por sí solo: **guarda como máximo 1 SOL en un vault**, y solo lo que puedas permitirte perder.

## Qué puede y qué no puede hacer quien envía tu order

| No puede | Puede |
|---|---|
| cambiar el monto, el destino o el fee | decidir no enviarlo, y entonces cualquier otro puede |
| ejecutarlo dos veces | ganar el fee que escribiste en el order |
| usarlo en otro vault o red | |
| firmar orders para tu vault con otra clave | |

## Qué cubren los tests

23 tests corren contra el programa real: monto, destino o fee cambiados, una cuenta de destino distinta de la firmada, repeticiones, orders caducados, orders para otro vault, programa o red, firmas de otra clave, un tipo desconocido, sacar más de lo que tiene el vault o su rent, el límite de 1 SOL, reemplazar la clave de un vault, SOL enviado antes de que existiera el vault, cerrar un vault, y orders viejos tras cerrar y volver a abrir un vault. Una prueba de principio a fin en devnet y Edgenet cubre crear un vault, enviar, el yard y ejecutar desde la página.

Aún no cubierto: fuzzing y verificación formal de las reglas de los orders.

## Tamaño de la transacción

Un swap es la order más grande: la order y su firma ML-DSA-44 ocupan unos 2,7 KB, y cada cuenta de la ruta de Jupiter se escribe completa, porque las transacciones v1 no tienen address lookup tables. Solana limita una transacción v1 a 4.096 bytes, así que el ejecutor pide a Jupiter rutas con pocas cuentas y vuelve a pedir con menos si la transacción sigue siendo demasiado grande. Por eso un swap puede tomar una ruta un poco peor que la mejor; el mínimo firmado se mantiene.

SIMD-0742 subiría el límite de v1 a 8.192 bytes. Compartimos nuestros datos de mainnet en la [discusión SIMD #795](https://github.com/solana-foundation/solana-improvement-documents/discussions/795).

## Claves

Tu clave secreta ML-DSA nunca sale del dispositivo que firma; el programa solo ve claves públicas y firmas. No hay recuperación: guarda tus 24 palabras.

¿Encontraste un problema? Abre una issue sin los detalles y pide una forma privada de enviarlos, o escribe a [@brainbloxsol](https://x.com/brainbloxsol).
