# Vault en mainnet

<p class="sub">Tu BloxVault en Solana mainnet, paso a paso: crearlo, llenarlo, enviar, hacer swap y cerrarlo. Cada order se firma sin conexión con tu clave ML-DSA-44, y solo esa clave puede mover el vault.</p>

## Antes de empezar

- Abre [brainblox.world/bunker](https://brainblox.world/bunker) e inicia sesión con tu PIN. Es la misma clave ML-DSA-44 del juego: una clave, un vault.
- Pulsa **Vault** arriba a la derecha. El menú **Network** de al lado dice **Mainnet**. Elige Devnet para probarlo todo antes con SOL de prueba.
- Ten un wallet con algo de SOL y al menos 690 $BBLX.

## Crea tu vault

<div class="steps">

### Envía SOL a la dirección de tu vault
El Vault muestra la dirección de tu vault y un código QR. Envía al menos **0.069 SOL** desde cualquier wallet. Unos **0.053 SOL** se quedan como depósito de rent del vault (mira [por qué rent](#por-que-un-deposito-de-rent)); se te devuelven al cerrarlo.

<Fig src="/img/vault-make.webp" caption="La dirección de tu vault y cuánto enviar." />

### Activa
Cuando la dirección tenga suficiente, pulsa **Activate my vault**. Tu clave pública ML-DSA queda fijada en el vault para siempre. Nuestro relayer paga la comisión de la transacción, así que no necesitas nada más.

<Fig src="/img/vault-activate.webp" caption="Listo para activar." />

### Añade $BBLX para los burns
Envía al menos **690 $BBLX** a la **misma dirección del vault** (tu wallet los pone sola en la cuenta $BBLX del vault). Cada order quema 69 $BBLX, así que 690 alcanzan para 10 orders. El Vault te avisa cuando quedan 3 orders o menos, y Send espera hasta que recargues.

<Fig src="/img/vault-open.webp" caption="Un vault abierto: SOL disponible, USDC y $BBLX." />

</div>

SOL, USDC y $BBLX van todos a la misma dirección del vault. Envía desde un wallet: algunos exchanges no envían a direcciones de programa.

## Swap

<div class="steps">

### Elige qué entra y qué sale
Pulsa **Swap**. Elige SOL o USDC y la cantidad, luego el token que quieres y adónde va. SOL ⇄ USDC puede ir a tu vault o a cualquier dirección; SOL o USDC a cualquier otro token va directo a una dirección.

### Pide el precio
**Get the price** consulta a Jupiter. El slippage se ajusta solo, como máximo 3 %. La order fija lo mínimo que recibes: si el precio lo supera, el swap no se ejecuta y nada sale de tu vault. Si Jupiter no tiene ruta de USDC al token elegido (USDC a $BBLX, que solo cotiza contra SOL), el bunker te lo dice: primero haz un swap USDC → SOL y luego SOL → ese token.

<Fig src="/img/vault-swap-price.webp" caption="El precio de Jupiter, lo mínimo que recibes y la comisión." />

### Desconéctate y firma con tu PIN
Apaga internet (Wi-Fi apagado o modo avión) y firma. Tu clave nunca toca la red.

<Fig src="/img/vault-swap-pin.webp" caption="Firmando sin conexión." />

### De vuelta en línea: publícala en el yard
Vuelve a encender internet y pulsa **Post to the yard**. La order va al yard de open relay en Solana Edgenet, firmada con la misma clave. Cualquiera puede ejecutarla en la [página de open relay](https://brainblox.world/openrelay) y ganar su comisión; si nadie lo hace en 120 segundos, lo hace nuestro relayer. Una order de swap caduca 10 minutos después de firmarla. Si Edgenet está ocupado, el bunker lo reintenta solo varias veces; si aun así no puede publicarla, pulsa **Post to the yard** otra vez en un momento. Tu orden sigue firmada y publicarla dos veces no causa ningún problema.

<Fig src="/img/vault-yard.webp" caption="En el yard: cualquiera puede ejecutarla." />

</div>

<Fig src="/img/vault-swapped.webp" caption="Hecho: los USDC están en el vault." />

## Enviar

**Send**, luego SOL o USDC, una dirección y una cantidad. Firma sin conexión con tu PIN y publícala en el yard, igual que un swap. Una order de envío o de cierre caduca una hora después de firmarla, y nadie puede cambiar su dirección, cantidad o comisión.

<Fig src="/img/vault-send-usdc.webp" caption="Enviando USDC a una dirección." />

## Cerrar

**Close vault** lo devuelve todo a la dirección que elijas: todo el SOL, incluido el depósito de rent, todos los USDC y el resto de tus $BBLX tras quemar los últimos 69. Un cierre mueve como máximo 1 SOL más el rent; si el vault tiene más, el bunker firma primero orders de envío para el resto y después el cierre, todo con un PIN, y se ejecutan en orden.

<Fig src="/img/vault-close.webp" caption="Cierre: elige adónde va todo." />

La misma clave puede volver a abrir el vault más tarde: envía SOL a la misma dirección y activa. Las orders firmadas antes del cierre nunca podrán ejecutarse.

## Comisiones

Toda la comisión va a quien ejecuta la order. Brainblox no se queda nada. El ejecutor también paga la comisión de transacción de Solana.

| Order | Comisión para el ejecutor | Quemado |
|---|---|---|
| Enviar SOL | 0.001 SOL + 0.1 % del SOL enviado | 69 $BBLX |
| Enviar USDC | 0.001 SOL + 0.1 % de los USDC enviados, pagado en USDC | 69 $BBLX |
| Swap SOL → USDC o cualquier token | 0.001 SOL + 0.1 % del SOL cambiado | 69 $BBLX |
| Swap USDC → SOL | 0.001 SOL + 0.1 % del mínimo de SOL que recibes | 69 $BBLX |
| Swap USDC → otro token | 0.001 SOL + 0.1 % de los USDC cambiados, pagado en USDC | 69 $BBLX |
| Cierre | 0.001 SOL + 0.1 % del SOL que sale, sin contar el rent | 69 $BBLX |

Cuando la dirección de destino aún no tiene cuenta para ese token, el ejecutor la crea y la comisión la cubre: unos **0.00075 SOL** más. El bunker muestra cada comisión antes de firmar.

Ejemplo: un swap de 0.1 SOL a USDC dentro de tu vault cuesta 0.0011 SOL y quema 69 $BBLX.

## Por qué un depósito de rent

Solana solo mantiene una cuenta mientras guarde un saldo mínimo según su tamaño, llamado rent. Un vault guarda tu clave pública ML-DSA-44 on-chain (unos 20 KB), así que su mínimo es de unos **0.053 SOL** al precio actual. Ese SOL se queda en el vault como depósito, no como comisión: no puedes gastarlo mientras el vault esté abierto, y el cierre te lo devuelve con todo lo demás.

## Límites

| | |
|---|---|
| Una order | como máximo 1 SOL o 100 USDC, comisión incluida |
| Un cierre | como máximo 1 SOL más el rent (los vaults más grandes se cierran en varias orders, un PIN) |
| Slippage | según el precio de Jupiter, como máximo 3 % |
| Order de swap | caduca 10 minutos después de firmarla |
| Order de envío o cierre | caduca una hora después de firmarla |
| Dentro del vault | solo SOL, USDC y $BBLX; los demás tokens van directo a una dirección |

::: warning Sin auditar
El programa es un verified build en Solana mainnet ([`3Uf6QVa2…`](https://solscan.io/account/3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743)) pero aún no está auditado. Usa cantidades pequeñas. Además es definitivo: su upgrade authority fue [revocada](https://solscan.io/tx/5KesMnJJwJv5CbUb6wSENCy1ZKR4gCn3E9Qc5Z4trvU7qGyTJ65qtqCuFRkkXU9pe8CV4VoqPPnaM18dSRd4af6u), así que nadie, ni el equipo, puede cambiarlo.
:::

::: danger Guarda tus 24 palabras
No hay recuperación. Si pierdes la clave, pierdes lo que hay en el vault.
:::

Más sobre cómo funciona: [Vaults](../openrelay/vaults), [Orders](../openrelay/orders), [Yard y página de open relay](../openrelay/yard).
