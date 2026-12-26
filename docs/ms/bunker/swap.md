# Swap

<p class="sub">Bina order di luar talian, tandatangan dengan kunci ML-DSA anda, hantar dalam talian, kemudian deposit dari mana-mana wallet. Brainblox tidak mengambil fee.</p>

## Aset

Syiling asli setiap rantaian dan stablecoin utamanya, seperti yang disenaraikan oleh NEAR Intents 1Click:

| Rantaian | Aset |
|---|---|
| Solana | SOL, USDC, USDT |
| Ethereum | ETH, USDC, USDT |
| Base | ETH, USDC |
| BNB Chain | BNB, USDC, USDT |
| Robinhood Chain | ETH, USDG, USDe |

## Langkah

<div class="steps">

### Log masuk dan pergi ke luar talian
Log masuk dengan kunci ML-DSA-44 yang sama seperti dalam permainan, kemudian matikan internet. Semasa anda dalam talian, borang dikunci.

### Isi dan tandatangan
Pilih rantaian dan token asal dan tujuan, jumlah, penerima dan alamat bayaran balik, kemudian tandatangan dengan PIN anda.

<Fig src="/img/gate-offline.webp" caption="Luar talian: bina dan tandatangan order." />

### Hidupkan internet untuk segerak
Memo `bbx swap v1 <sha256 of the order>` pergi ke Solana Edgenet, ditandatangani dengan kunci anda. Relayer swap menyemak memo itu (penandatangan dan sha256), kemudian meminta sebut harga dengan alamat deposit daripada 1Click.

### Deposit, kemudian luar talian
Hantar jumlah tepat ke alamat deposit dari mana-mana wallet atau exchange (telefon boleh mengimbas QR). 1Click membuat swap dan menghantar kepada penerima, atau membayar balik ke alamat bayaran balik. Sebaik deposit dilihat, anda boleh mematikan internet.

</div>

::: tip Tiada siapa memegang syiling anda
Permainan mahupun relayer swap tidak pernah memegang syiling anda. Hanya fee 1Click dikenakan.
:::
