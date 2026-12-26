# Límites y seguridad

<p class="sub">Aún sin auditar. De momento, guarda como máximo 1 SOL en un vault.</p>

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

23 tests corren contra el programa real: monto, destino o fee cambiados, una cuenta de destino distinta de la firmada, repeticiones, orders caducados, orders para otro vault, programa o red, firmas de otra clave, un tipo desconocido, sacar más de lo que tiene el vault o su rent, el límite de 1 SOL, reemplazar la clave de un vault, SOL enviado antes de que existiera el vault, cerrar un vault, y orders viejos tras cerrar y volver a abrir un vault. Una prueba de principio a fin en devnet y Edgenet cubre crear un vault, enviar, el board y ejecutar desde la página.

Aún no cubierto: fuzzing y verificación formal de las reglas de los orders.

## Claves

Tu clave secreta ML-DSA nunca sale del dispositivo que firma; el programa solo ve claves públicas y firmas. No hay recuperación: guarda tus 24 palabras.

¿Encontraste un problema? Abre una issue sin los detalles y pide una forma privada de enviarlos, o escribe a [@brainbloxsol](https://x.com/brainbloxsol).
