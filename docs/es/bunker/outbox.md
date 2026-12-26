# Outbox

<p class="sub">Cada order que firmaste, y en qué punto está.</p>

El Outbox es la terminal junto a Swap en el bunker del juego. Lista tus orders firmados:

| Estado | Significado |
|---|---|
| Signed · waiting to send | Firmado sin conexión, aún no enviado. Enciende internet y pulsa Send |
| Sending… | Enviándose |
| Waiting for your deposit | Enviado; se muestra la dirección de depósito con un código QR |
| Deposit seen | 1Click vio tu depósito |
| Swapping | 1Click está haciendo el swap |
| Done | Entregado al destinatario |
| Deposit too small | El depósito fue menor de lo que necesita el order |
| Refunded | Devuelto a la dirección de reembolso |
| Failed | El swap falló |
| Cancelled | Cancelado |
| Not sent | El envío falló; el order dice por qué |

Cuando se ve el depósito, el swap termina solo del lado de 1Click, así que puedes desconectarte; el Outbox muestra el resultado la próxima vez que el juego esté en línea.

El Outbox también tiene un botón **Rewards wallet**. Mira [Wallet de recompensas](./rewards-wallet).
