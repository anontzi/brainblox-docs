# Salir de Vault v1 (terminal)

<p class="sub">Vault v1 se está retirando. La aplicación web pasa a Vault v3 y después v1 no tendrá página web. Tus fondos siguen siendo tuyos: sácalos desde el terminal cuando quieras.</p>

## Qué necesitas

- Tus 24 palabras de Vault v1.
- Una dirección de wallet de Solana que reciba todo.
- [Node.js](https://nodejs.org) 20 o superior y git.

## Ejecútalo

```sh
git clone https://github.com/anontzi/brainblox-openrelay.git
cd brainblox-openrelay
npm install
node tools/exit-v1.mjs
```

El script pide tus 24 palabras (ocultas al escribir) y luego la dirección de destino. Muestra lo que contiene el vault y lo que va a pasar. No se envía nada hasta que escribas `YES`.

## Qué ocurre

- La order de cierre se firma en tu ordenador con tu clave ML-DSA-44. Tus palabras y tu clave privada nunca se envían; al relayer solo llegan la clave pública y las orders firmadas.
- El SOL (incluido el depósito de rent), los USDC y los $BBLX van a tu dirección.
- Cada order paga al relayer 0,001 SOL más el 0,1 % del SOL que mueve, y quema 69 $BBLX.
- Un vault con más de 1 SOL aproximadamente necesita varias orders. El script las firma y envía una tras otra: ten $BBLX suficientes para 69 por order.

## Conviene saber

- Con menos de 69 $BBLX en el vault no se quema nada y esos $BBLX se quedan dentro. El script avisa antes de confirmar.
- Los tokens distintos de SOL, USDC y $BBLX enviados a la dirección del vault no se mueven.
- El programa es definitivo: nadie, ni el equipo, puede cambiarlo. Si nuestro relayer está caído, ejecuta [el tuyo](./run-relayer) y añade `--relayer http://localhost:8787/mainnet`.
- Nunca escribas tus 24 palabras en una web, un chat o un mensaje a nadie, ni a nosotros.

[exit-v1.mjs](https://github.com/anontzi/brainblox-openrelay/blob/main/tools/exit-v1.mjs) · [github.com/anontzi/brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay)
