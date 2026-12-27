# Tu propio relayer

<p class="sub">Cualquiera puede ejecutar orders de BloxVault y ganar su fee. Corre el relayer desde el repo con tu propio wallet: vigila el yard y envía cada order que puede, en mainnet.</p>

## Lo que ganas y lo que pagas

- **Ganas** el fee escrito en cada order que logras ejecutar: en mainnet 0,001 SOL más el 0,1 % de lo que envía el order (pagado en USDC cuando el order envía USDC).
- **Pagas** la comisión de transacción de Solana de cada order que envías, y el rent de cualquier cuenta que el order necesite y no cubra: el token account de un destino lo cubre el fee del order, y el primer swap por Pump de un vault también crea la pequeña cuenta por comprador de Pump.
- **Gana el primero.** Si otro ejecuta un order antes, el tuyo se rechaza en la simulación, antes de enviar nada, así que no te cuesta nada.
- **Nunca tienes fondos de nadie.** El programa comprueba la firma ML-DSA de cada order y solo te paga el fee escrito en él. Un relayer no puede cambiar un order.

## Lo que necesitas

- Node.js 20 o más reciente y git.
- Un **wallet nuevo solo para el relayer**, con un poco de SOL para comisiones (0,05 SOL basta para empezar). Nunca uses tu wallet principal.
- Una **URL de RPC de mainnet** de un proveedor. El RPC público de mainnet tiene límites y no está pensado para esto.

## Configuración

<div class="steps">

### Descarga el código

```sh
git clone https://github.com/anontzi/brainblox-openrelay
cd brainblox-openrelay
npm install
```

### Crea el wallet del relayer

```sh
solana-keygen new -o relayer.json
```

Envíale un poco de SOL desde otro wallet. Guarda `relayer.json` en privado: es la clave que paga las comisiones y recibe lo que ganas.

### Córrelo en mainnet

```sh
MAINNET_RPC_URL=<your mainnet RPC URL> \
MAINNET_PROGRAM_ID=3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743 \
MAINNET_RELAYER_KEY=relayer.json \
MAINNET_SWAPS=1 \
WAIT=0 \
npm run relayer
```

`MAINNET_SWAPS=1` es obligatorio: cada order de mainnet que sale del bunker es versión 3, y sin él el relayer los rechaza. `WAIT=0` hace que ejecute un order en cuanto lo ve en el yard; el relayer oficial espera 120 segundos, así que llegas antes.

### Compruébalo

```sh
curl http://localhost:8787/mainnet/health
```

Muestra el programa, la dirección de tu relayer y su fee mínimo. Cada order que ejecuta queda registrado como `mainnet: yard order #… executed after …s: <transaction>`.

</div>

## Ajustes

| Ajuste | Qué hace |
|---|---|
| `MAINNET_RPC_URL`, `MAINNET_PROGRAM_ID` | Tu RPC y el programa BloxVault |
| `MAINNET_RELAYER_KEY` or `MAINNET_RELAYER_KEY_JSON` | La keypair del relayer: una ruta de archivo, o el mismo array JSON como texto para hosts que solo aceptan variables de entorno |
| `MAINNET_SWAPS=1` | Ejecutar orders versión 3, que son todos los orders de mainnet del bunker (obligatorio) |
| `WAIT` | Segundos que un order espera en el yard antes de que este relayer lo ejecute (120 por defecto) |
| `MIN_FEE` | Lamports que un order debe pagar para que este relayer lo envíe (10.000 por defecto) |
| `PORT` | Puerto HTTP (8787 por defecto) |
| `YARD_WATCH=0` | Apagar la vigilancia del yard y recibir orders solo por HTTP |
| `JUPITER_API_KEY` | Opcional, para la API de Jupiter |
| `DEVNET_RPC_URL`, `DEVNET_PROGRAM_ID`, `DEVNET_RELAYER_KEY` | Servir también devnet con SOL de prueba (programa `eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`) |

No hace falta abrir el puerto HTTP para ganar: la vigilancia del yard encuentra los orders sola. Ábrelo solo si quieres que las apps envíen orders directamente a tu relayer (consulta [Relayer oficial](./relayer) para la API).

::: tip Sin auditar
BloxVault es un build verificado en mainnet, definitivo (nadie puede actualizarlo), pero aún sin auditar. Guarda solo un poco de SOL en el wallet del relayer.
:::
