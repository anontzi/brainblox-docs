# Wallet de recompensas

<p class="sub">Vincula a tu clave ML-DSA la dirección pública del wallet de Solana que tiene tus $BBLX. Un memo, sin conectar el wallet.</p>

<Fig src="/img/rewards-bind.webp" caption="La pestaña Rewards wallet." small />

<div class="steps">

### Ábrela
La pestaña **Rewards wallet** en la página y la app del bunker, o el botón en el terminal Rewards del juego.

### Pega la dirección de tu wallet
La dirección pública del wallet de Solana que tiene tus $BBLX, y marca "I understand this is for good".

### Vincular para siempre
Tienes que estar en línea. El vínculo es un memo, `brainblox bind | wallet <address> | ML-DSA-44`, firmado con tu clave ML-DSA y enviado a Solana Edgenet.

</div>

Las recompensas solo van a la dirección vinculada, así que vincular la dirección de otra persona no te da nada. Cuenta el primer vínculo de una clave, y un wallet pertenece a la primera clave que lo vinculó.

::: info ¿Alguien vinculó tu wallet antes?
Envía 0 SOL desde ese wallet a sí mismo en Solana mainnet con el memo `brainblox bind <your ML-DSA address>`. Eso prueba que el wallet es tuyo, y el script de recompensas lo sigue.
:::

Cómo se calculan las recompensas: [Recompensas](../play/rewards).
