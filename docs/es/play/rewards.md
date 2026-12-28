# Recompensas

<p class="sub">Vincula a tu clave ML-DSA el wallet de Solana que tiene tus $BBLX. Cada 4 horas, en momentos aleatorios, se toman snapshots de lo que tienes.</p>

::: warning Una prueba
La XP la declara cada uno, las reglas pueden cambiar y no se promete nada. El primer pago llega después de anunciar las reglas finales en X.
:::

## Vincular un wallet

En el bunker (la pestaña **Rewards wallet** en la página y la app del bunker, o el botón en el terminal Rewards del juego), pega la dirección pública del wallet de Solana que tiene tus $BBLX y marca "I understand this is for good". No hay conexión de wallet ni nada que firmar en el wallet: el vínculo es un memo firmado con tu clave ML-DSA en Solana Edgenet. Mira [Wallet de recompensas](../bunker/rewards-wallet).

Cuenta el primer vínculo de una clave, y un wallet pertenece a la primera clave que lo vinculó.

## Cómo se calculan las recompensas

- Cada 4 horas, en un momento aleatorio, se toma un snapshot de los $BBLX de cada wallet vinculado y se publica en el repo del juego para que cualquiera lo compruebe.
- Cuando se llena el pool, se reparte sobre todo lo ocurrido desde el último llenado: **puntuación = √(XP sincronizada desde el último llenado) × √(promedio de $BBLX en esos snapshots)**. Hace falta jugar y mantener.
- Cada recompensa se redondea hacia abajo a lamports enteros, así que un llenado nunca paga más que el pool. Esa regla está [probada en Lean](../developers/lean).
- Vender detiene lo que viene después pero conserva lo ganado. Nada caduca.
- Las recompensas van directamente al wallet vinculado; no hay nada que reclamar.
