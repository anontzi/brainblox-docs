# Página y app del bunker

<p class="sub">El bunker es donde haces swaps. Está en el juego, en su propia página brainblox.world/bunker y como app propia.</p>

## Tres lugares, el mismo código

| | Dónde | Qué |
|---|---|---|
| En el juego | Un bunker de hormigón a unos 100 bloques del inicio; pulsa E en la puerta | Terminales Swap y Outbox |
| Página del bunker | [brainblox.world/bunker](https://brainblox.world/bunker) | Pestañas: Vault, Assistant, Swap, Rewards wallet, Teach Q404 |
| App del bunker | [brainblox.world/bunker](https://brainblox.world/bunker), instalada desde el navegador | La misma página como app instalable que se abre sin internet tras una visita |

Los tres firman con la misma clave ML-DSA-44 y usan el mismo código de orders y firma.

## La regla de internet

Los orders se crean y firman **sin conexión**, se envían **en línea**, y luego vuelves a estar **sin conexión**.

<div class="fig-row">
<Fig src="/img/gate-online.webp" caption="En línea: el formulario está bloqueado hasta que te desconectas." />
<Fig src="/img/gate-signed.webp" caption="Firmado sin conexión: espera a que enciendas internet para sincronizar." />
</div>

Antes de decirte que te desconectes, el bunker comprueba que todo funciona sin conexión (el modelo Q404 está cargado y, en la app, cada archivo está guardado en tu dispositivo).

## Páginas de esta sección

<div class="cards">
  <a class="card" href="./assistant"><b>Assistant</b><span class="d">Di el swap con tus palabras.</span></a>
  <a class="card" href="./swap"><b>Swap</b><span class="d">El formulario manual y los pasos.</span></a>
  <a class="card" href="./outbox"><b>Outbox</b><span class="d">Los orders firmados y su estado.</span></a>
  <a class="card" href="./rewards-wallet"><b>Wallet de recompensas</b><span class="d">Vincula el wallet que tiene tus $BBLX.</span></a>
</div>
