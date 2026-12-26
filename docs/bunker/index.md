# Bunker page and app

<p class="sub">The bunker is where you swap. It is in the game, on its own page at brainblox.world/bunker, and as its own app.</p>

## Three places, the same code

| | Where | What |
|---|---|---|
| In the game | A concrete bunker about 100 blocks from the start; press E at the door | Swap and Outbox terminals |
| Bunker page | [brainblox.world/bunker](https://brainblox.world/bunker) | Tabs: Vault, Assistant, Swap, Rewards wallet, Teach Q404 |
| Bunker app | [brainblox.world/bunker](https://brainblox.world/bunker), installed from the browser | The same page as an installable app that opens with the internet off after one visit, with the same key as the game |

All three sign with the same ML-DSA-44 key and run the same order and signing code.

## The internet rule

Orders are built and signed **offline**, sent **online**, then you go **offline** again.

<div class="fig-row">
<Fig src="/img/gate-online.webp" caption="Online: the form is locked until you go offline." />
<Fig src="/img/gate-signed.webp" caption="Signed offline: it waits until you turn the internet on to sync." />
</div>

Before telling you to go offline, the bunker checks that everything works offline (the Q404 model is loaded and, in the app, every file is stored on your device).

## Pages in this section

<div class="cards">
  <a class="card" href="./assistant"><b>Assistant</b><span class="d">Say the swap in your own words.</span></a>
  <a class="card" href="./swap"><b>Swap</b><span class="d">The manual form and the steps.</span></a>
  <a class="card" href="./outbox"><b>Outbox</b><span class="d">Signed orders and their status.</span></a>
  <a class="card" href="./rewards-wallet"><b>Rewards wallet</b><span class="d">Bind the wallet that holds your $BBLX.</span></a>
</div>
