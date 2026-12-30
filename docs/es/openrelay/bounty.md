# Bounty

<p class="sub">10 SOL en Solana mainnet para quien los saque del vault sin nuestra firma ML-DSA-44. Abierto ahora, sin fecha de fin.</p>

## El reto

Cada order de BloxVault v2 necesita dos firmas: la del wallet propietario (Ed25519) y la de una clave ML-DSA-44. Para el bounty financiamos un vault y **publicamos la clave privada del wallet propietario**, así que cualquiera puede firmar lo que quiera con ella. La clave ML-DSA-44 se queda con nosotros. Si sacas SOL del vault sin esa firma, el SOL es tuyo. La pregunta: ¿basta una clave de wallet filtrada o rota para llevarse los fondos? No debería.

| | |
|---|---|
| Programa | [`B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK`](https://solscan.io/account/B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK) |
| Vault | [`481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C`](https://solscan.io/account/481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C) |
| Wallet propietario (clave pública) | `WcRXhMLwqH4tmvGCPmtzHXVVU2YyFmVdqySaiLimehY` |
| Premio | 10 SOL, y sigue creciendo con el tiempo mientras nadie se lo lleve |

## Vault de TAO

Un segundo vault de bounty, para TAO, funciona con el mismo programa: [`3YeJhEvd…5ZDTD`](https://solscan.io/account/3YeJhEvdknfY1fhVaQNQTAjmvs94EfvPGDmgxsT5ZDTD). La clave de su wallet propietaria también está publicada, en la [página del bounty](https://brainblox.world/bounty).

## Definitivo y comprobable

La upgrade authority del programa está revocada, así que nadie, nosotros incluidos, puede cambiarlo. Compruébalo tú mismo con `node sdk/immutable.mjs B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK`, que lo lee de la cadena y falla mientras alguien aún pueda reemplazar el programa. El build está verificado contra el código fuente público.

## Reglas

- Vale cualquier forma que funcione on-chain, siempre que use solo el programa, Solana y la clave de wallet publicada. Sacar nuestra clave ML-DSA-44 de nuestras máquinas no cuenta.
- La primera transacción que saque SOL del vault sin nuestra firma ML-DSA-44 se lleva lo que sacó.
- Cuéntanos después cómo lo hiciste, en un issue del repositorio, para que el arreglo llegue a todos.
- Los bugs que no mueven fondos pero rompen algo también son bienvenidos como issues.

## Qué está demostrado y qué no

Las reglas del vault están modeladas en Lean 4 con 8 teoremas, y 70 tests cubren el código real. El archivo Lean demuestra un modelo de las reglas, no el programa en Rust ni las matemáticas de las firmas. El programa no ha sido auditado por terceros.

## Pruébalo

Usa la [página del bounty](https://brainblox.world/bounty): importa la clave de wallet publicada, añade una clave ML-DSA-44 propia e intenta mover el dinero. Simular es gratis; enviar va on-chain, pagado por tu wallet o, por 0,0001 SOL, por el relayer de Brainblox. El código, el formato del order y los tests están en [GitHub](https://github.com/anontzi/bloxvault-bounty).
