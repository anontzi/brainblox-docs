# Relayer oficial

<p class="sub">Un programa pequeño que cualquiera puede ejecutar. Toma un order firmado, lo verifica, lo simula y lo envía, pagando el fee de Solana con su propio wallet.</p>

## Qué hace

<div class="steps">

### Recibe el order firmado
Por HTTP: el order (158 bytes) y su firma ML-DSA, en base64.

### Lo verifica
Red y programa correctos, un tipo que conoce, un fee de al menos su mínimo, no caducado, y el siguiente número de order del vault.

### Lo simula
No se envía nada si el programa lo rechazaría, así que un order malo no le cuesta nada al relayer.

### Lo envía
Como transacción v1, firmada por el wallet Ed25519 del propio relayer como pagador del fee. El programa le devuelve al relayer el fee escrito en el order.

</div>

El relayer nunca guarda fondos de nadie y no puede cambiar un order. Lo peor que puede hacer es no enviarlo, y entonces cualquier otro puede.

## Ejecutar uno

```sh
RPC_URL=https://api.devnet.solana.com \
PROGRAM_ID=eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm \
NETWORK=devnet RELAYER_KEY=relayer-keypair.json \
npm run relayer
```

`PORT` (8787 por defecto) y `MIN_FEE` (lamports que debe pagar un order, 10.000 por defecto) son opcionales.

Para correr uno en mainnet y ganar los fees de los orders, sigue [Tu propio relayer](./run-relayer).

## API HTTP

| Petición | Qué hace |
|---|---|
| `GET /health` | programa, red, dirección del relayer, fee mínimo |
| `GET /vault/<public key>` | dirección del vault, estado, siguiente número de order, saldo y el rent que necesita (clave pública en base64) |
| `POST /vault {publicKey}` | crea el vault cuando su dirección tiene SOL suficiente para el rent |
| `POST /order {order, signature}` | verifica, simula y envía un order firmado |
| `POST /rpc {method, params}` | para páginas: pasa lecturas, simulación y una transacción firmada por la propia página al RPC del relayer (el RPC público de mainnet rechaza navegadores); los demás métodos se rechazan |
| `GET /mainnet/quote?…` | para páginas: la respuesta build de Jupiter para un swap, pedida por el relayer |

Pon `/mainnet` o `/devnet` antes de cada ruta para elegir la red (por ejemplo `GET /mainnet/health`); sin prefijo es mainnet. Un solo relayer puede servir las dos redes, cada una con su RPC, programa y clave (ajustes `DEVNET_*` y `MAINNET_*`).

Los errores vuelven como `{ "error": "…" }` con estado 400, en palabras simples (por ejemplo "the vault expects order number 3, this is 2").

::: tip
El relayer oficial funciona en `https://relay.brainblox.world` para las dos redes. También vigila el yard y ejecuta cualquier order que nadie ejecute en 120 segundos, en la red firmada en él.
:::
