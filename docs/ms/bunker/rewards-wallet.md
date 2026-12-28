# Wallet ganjaran

<p class="sub">Ikat alamat awam wallet Solana yang menyimpan $BBLX anda kepada kunci ML-DSA anda. Satu memo, tiada sambungan wallet.</p>

<Fig src="/img/rewards-bind.webp" caption="Tab Rewards wallet." small />

<div class="steps">

### Bukanya
Tab **Rewards wallet** di halaman dan app bunker, atau butang dalam terminal Rewards permainan.

### Tampal alamat wallet anda
Alamat awam wallet Solana yang menyimpan $BBLX anda, dan tandakan "I understand this is for good".

### Ikat selama-lamanya
Anda mesti dalam talian. Ikatan ialah satu memo, `brainblox bind | wallet <address> | ML-DSA-44`, ditandatangani dengan kunci ML-DSA anda dan dihantar ke Solana Edgenet.

</div>

Ganjaran hanya pergi ke alamat terikat, jadi mengikat alamat orang lain tidak memberi apa-apa. Ikatan pertama sesuatu kunci yang dikira, dan wallet menjadi milik kunci pertama yang mengikatnya.

::: info Orang lain mengikat wallet anda dahulu?
Hantar 0 SOL dari wallet itu kepada dirinya sendiri di Solana mainnet dengan memo `brainblox bind <your ML-DSA address>`. Itu membuktikan wallet itu milik anda, dan skrip ganjaran mengikutinya.
:::

Bagaimana ganjaran dikira: [Ganjaran](../play/rewards).
