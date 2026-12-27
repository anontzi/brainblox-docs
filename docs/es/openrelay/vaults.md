# Vaults

<p class="sub">Un usuario, un vault: una cuenta del programa que solo responde a tu clave ML-DSA-44.</p>

## La dirección

Un vault es una PDA del programa: `["vault", sha256(your ML-DSA-44 public key)]`. Una clave tiene exactamente una dirección de vault, y se conoce sin conexión, antes de que haya nada on-chain.

## Crear un vault

<div class="steps">

### Envía SOL a la dirección
Desde cualquier wallet, o directamente desde un exchange. Unos **0,053 SOL** se convierten en el depósito de rent del vault a la tarifa de hoy; lo recuperas al cerrar el vault. El SOL enviado antes de que exista el vault se conserva.

### Activa
Una transacción v1: tres pasos `GrowVault` (Solana deja que un programa amplíe una cuenta 10.240 bytes por instrucción, y una clave preparada ocupa 20.544 bytes) y `LockVault`, que fija tu clave pública para siempre. Cualquiera puede pagarla; si la dirección ya tiene el rent, quien paga solo paga el fee de transacción. Nuestro relayer lo hace por ti.

### Úsalo
A partir de ahí, cada order se firma solo con tu clave ML-DSA.

</div>

## Cerrar un vault

Un order de cierre envía todo lo que tiene el vault, rent incluido, a la dirección que elijas, menos el fee para quien lo envía. Queda un registro de 16 bytes con el siguiente número de order, así que si la misma clave vuelve a abrir el vault, los orders firmados antes del cierre nunca podrán ejecutarse. Un cierre toma como máximo 1 SOL más el rent del vault; si tiene más, envía una parte primero.

## Comisiones y quema de $BBLX

| | Devnet | Mainnet |
|---|---|---|
| Comisión para el ejecutor | 0,00001 SOL | 0,001 SOL más el 0,1 % de lo que envía la orden |
| Quemado por orden | nada | 69 $BBLX de tu vault |
| Formato de orden | versión 1 | versión 3 |

Toda la comisión es para quien ejecuta la orden; Brainblox no se queda nada. En mainnet tu vault también guarda $BBLX para las quemas: justo después de activarlo, envía al menos **690 $BBLX** a la dirección de tu vault, la misma que para los SOL (tu wallet los pone en la cuenta $BBLX del vault) (suficiente para 10 órdenes). El bunker te avisa cuando quedan 3 órdenes o menos, y Send espera hasta que recargues. Un cierre quema 69 y devuelve el resto de tus $BBLX junto con los SOL.

Un vault con más de lo que puede llevar una orden (1 SOL) también se cierra de una vez: el bunker firma primero órdenes de envío por el resto y luego el cierre, todo con un solo PIN, y se ejecutan en orden.

## USDC y swaps (mainnet)

En mainnet un vault guarda **USDC** además de SOL, y cambia a través de **Jupiter** directamente desde el vault. Envía SOL, USDC y $BBLX a la misma dirección del vault desde una wallet (algunos exchanges no envían a direcciones de programa).

| Cambias | Va |
|---|---|
| SOL ⇄ USDC | a tu vault, o a cualquier dirección |
| SOL o USDC → cualquier otro token | directo a una dirección |

El bunker primero le pide un precio a Jupiter, con un slippage dinámico de 3% como máximo, y luego firmas sin conexión. El order dice lo mínimo que recibes: si el precio baja de eso, el swap no corre y no sale nada de tu vault. Caduca en 10 minutos. Un order cambia como máximo 1 SOL o 100 USDC.

Las comisiones van al ejecutor: 0,001 SOL más el 0,1% de lo que sale del vault (en USDC cuando son USDC; para USDC → SOL, el 0,1% de los SOL que recibes), más unos 0,00075 SOL (la renta de la cuenta a la tarifa actual) cuando la dirección necesita una cuenta de token nueva. Cada order quema 69 $BBLX. Un cierre también devuelve tus USDC.

::: danger Guarda tus 24 palabras
No hay recuperación. Si se pierde la clave, se pierde lo que tiene el vault.
:::
