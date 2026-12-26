# Swap

<p class="sub">Crea un order sin conexión, fírmalo con tu clave ML-DSA, envíalo en línea y deposita desde cualquier wallet. Brainblox no cobra fee.</p>

## Activos

La moneda nativa de cada cadena y sus principales stablecoins, tal como los lista NEAR Intents 1Click:

| Cadena | Activos |
|---|---|
| Solana | SOL, USDC, USDT |
| Ethereum | ETH, USDC, USDT |
| Base | ETH, USDC |
| BNB Chain | BNB, USDC, USDT |
| Robinhood Chain | ETH, USDG, USDe |

## Pasos

<div class="steps">

### Entra y desconéctate
Entra con la misma clave ML-DSA-44 que en el juego y apaga internet. Mientras estás en línea, el formulario está bloqueado.

### Rellena y firma
Elige la cadena y el token de origen y de destino, el monto, el destinatario y la dirección de reembolso, y firma con tu PIN.

<Fig src="/img/gate-offline.webp" caption="Sin conexión: crea y firma el order." />

### Enciende internet para sincronizar
Un memo `bbx swap v1 <sha256 of the order>` va a Solana Edgenet, firmado con tu clave. El relayer de swap comprueba ese memo (firmante y sha256) y pide a 1Click una cotización con dirección de depósito.

### Deposita y desconéctate
Envía el monto exacto a la dirección de depósito desde cualquier wallet o exchange (un móvil puede escanear el QR). 1Click hace el swap y entrega al destinatario, o reembolsa a la dirección de reembolso. Cuando se ve el depósito puedes apagar internet.

</div>

::: tip Nadie guarda tus monedas
Ni el juego ni el relayer de swap guardan nunca tus monedas. Solo se aplica el fee de 1Click.
:::
