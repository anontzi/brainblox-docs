# Misiones y XP

<p class="sub">Las misiones se suceden una tras otra. Cada misión terminada es un registro de XP firmado con tu clave ML-DSA, así que la XP sigue contando sin conexión.</p>

## Misiones

| Misión | Qué haces |
|---|---|
| Find chunk | Encontrar un chunk por su sha256 |
| Bug hunt | Derribar 8 glitches, +20 XP |
| Fix the brain | Reparar ahí los bloques rojos (R para empezar, E para reparar, X para salir) |
| Byte hunt | Encontrar un bloque con un valor dado |
| Train | Valorar las respuestas de la IA o escribir una mejor |
| Fly | Volar alrededor del mundo |

Cada glitch derribado suma +1 XP extra. Los ejemplos de Teach Q404 dan 5 XP cada uno.

## Sincronizar

**Sync** envía un resumen de tu XP a Solana Edgenet en una sola transacción firmada con ML-DSA. Tu XP queda firmada en el navegador hasta que pulsas Sync.

El gas de Edgenet es gratis y se pide por ti: si no tienes, Sync se lo pide primero al faucet.

::: info Reinicio de Edgenet
Si Edgenet se reinició y tu última sincronización ya no está, el juego lo nota cuando está en línea y vuelve a contar cada registro como no sincronizado, así que un solo Sync recupera la XP.
:::

La XP la declara cada jugador y la firma su clave.
