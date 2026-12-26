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

::: danger Guarda tus 24 palabras
No hay recuperación. Si se pierde la clave, se pierde lo que tiene el vault.
:::
