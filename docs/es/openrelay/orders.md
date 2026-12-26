# Orders

<p class="sub">Un order son 158 bytes (versión 1), 238 bytes (versión 2) o 279 bytes (versión 3, con USDC y swaps), firmados sin conexión con ML-DSA-44. El programa lee los mismos bytes y verifica cada campo antes de que se mueva nada.</p>

## Los campos

| Bytes | Campo | Qué verifica el programa |
|---|---|---|
| 0–18 | `"brainblox-openrelay"` | debe coincidir |
| 19 | versión, `1` | debe coincidir |
| 20 | red: `1` devnet, `2` mainnet | debe ser la red para la que se compiló el programa |
| 21–52 | dirección del programa | debe ser este programa |
| 53–84 | dirección del vault | debe ser el vault de la instrucción |
| 85–92 | número de order | debe ser el siguiente número del vault; sube en uno cuando el order se ejecuta |
| 93–100 | caducidad (segundos unix) | se rechaza después de esa hora |
| 101 | tipo: `1` enviar SOL, `2` cerrar el vault | los tipos desconocidos se rechazan |
| 102–133 | destino | debe ser la cuenta de destino de la instrucción |
| 134–141 | monto (lamports) | enviado al destino; `0` para un cierre |
| 142–149 | fee (lamports) | pagado a quien envía el order |
| 150–157 | mínimo a recibir | swaps: lo mínimo que debe recibir el destino; `0` para otros orders de versión 3 |
| 158–189 | mint del token quemado (versión 2) | se quema de la cuenta de token del vault; todo ceros si no hay |
| 190–197 | cantidad quemada (versión 2) | unidades del token; en mainnet el bunker escribe 69 $BBLX |
| 198–229 | dirección de la plataforma (versión 2) | recibe la comisión de plataforma; todo ceros si no hay |
| 230–237 | comisión de plataforma (versión 2) | lamports; el bunker escribe 0 |
| 238 | lo que sale del vault (versión 3) | `0` SOL, `1` USDC |
| 239–270 | token que compra un swap (versión 3) | su mint; todo ceros para SOL |
| 271–278 | comisión en USDC (versión 3) | unidades del token, para quien envía el order cuando salen USDC del vault |

Las orders versión 1 corren en el programa de devnet que usa todo el mundo (`eyr2uY8w…`). Las orders versión 2 corren en el programa de mainnet y su copia de prueba en devnet (`92cERu4E…`); la quema y la comisión de plataforma van firmadas como el resto, así que nadie puede saltárselas ni cambiarlas.

Los orders de versión 3 corren en el programa de mainnet: el kind `3` envía USDC y el kind `4` cambia SOL o USDC a través de Jupiter por al menos el mínimo a recibir. Quien ejecuta un swap elige la ruta; el programa comprueba que no salió del vault más que el monto y que llegó al menos el mínimo.

La firma ocupa 2.420 bytes. Una instrucción `Execute` ocupa 2.579 bytes (2.659 en la versión 2), así que se envía como transacción v1 (hasta 4.096 bytes, activa en mainnet desde septiembre de 2026). Un order con su verificación ML-DSA usa unas 275.000 compute units.

## Por qué está cada campo

- **Programa, red y vault** impiden usar un order en cualquier otro sitio.
- **El número de order** impide repeticiones: cada order se ejecuta una vez, en orden. Un order rechazado no gasta su número.
- **La caducidad** impide que alguien guarde un order y lo envíe mucho después.
- **Destino, monto y fee** están firmados, así que nadie puede cambiar a dónde va el SOL ni subir su propio fee.

## Códigos de error

| Código | Nombre | Significado |
|---|---|---|
| 3 | WrongVaultAddress | la dirección del vault no corresponde a la clave |
| 4 | VaultExists | el vault ya existe |
| 5 | NotAVault | no es un vault abierto |
| 6 | WrongDomain | no es un order de Brainblox |
| 7 | WrongNetwork | firmado para otra red |
| 8 | WrongProgram | firmado para otro programa |
| 9 | WrongVault | firmado para otro vault |
| 10 | UnknownKind | tipo de order desconocido |
| 11 | WrongDestination | un destino distinto del firmado |
| 12 | WrongOrderNumber | ya ejecutado, o aún no es su turno |
| 13 | Expired | el order caducó |
| 14 | BadSignature | la firma no corresponde a la clave del vault |
| 15 | NotEnoughFunds | más de lo que tiene el vault, o de su rent |
| 16 | BadOrder | un order de cierre con monto |
| 17 | TooBig | más de 1 SOL o 100 USDC en un order |
| 18 | BadTokenAccounts | cuentas de token equivocadas para este order |
| 19 | NotEnoughTokens | el vault tiene menos tokens de los que necesita el order |
| 20 | BadSwap | la ruta del swap hizo algo que no puede |
| 21 | TooLittleOut | el swap da menos que el mínimo firmado |

Especificación completa: [ORDER.md](https://github.com/anontzi/brainblox-openrelay/blob/main/ORDER.md)
