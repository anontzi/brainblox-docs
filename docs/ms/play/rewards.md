# Ganjaran

<p class="sub">Ikat wallet Solana yang menyimpan $BBLX anda kepada kunci ML-DSA anda. Snapshot pegangan anda diambil setiap 4 jam, pada masa rawak.</p>

::: warning Satu ujian
XP dilaporkan sendiri, peraturan boleh berubah, dan tiada apa dijanjikan. Bayaran pertama datang selepas peraturan akhir diumumkan di X.
:::

## Ikat wallet

Di bunker (tab **Rewards wallet** di halaman dan app bunker, atau butang dalam terminal Rewards permainan), tampal alamat awam wallet Solana yang menyimpan $BBLX anda dan tandakan "I understand this is for good". Tiada sambungan wallet dan tiada apa untuk ditandatangani dalam wallet: ikatan ialah satu memo yang ditandatangani dengan kunci ML-DSA anda di Solana Edgenet. Lihat [Wallet ganjaran](../bunker/rewards-wallet).

Ikatan pertama sesuatu kunci yang dikira, dan wallet menjadi milik kunci pertama yang mengikatnya.

## Bagaimana ganjaran dikira

- Satu snapshot $BBLX yang dipegang oleh setiap wallet terikat diambil pada masa rawak dalam setiap 4 jam, dan dimasukkan ke repo permainan untuk sesiapa menyemaknya.
- Apabila pool diisi, ia dibahagikan untuk tempoh sejak pengisian terakhir: **skor = √(XP disegerakkan sejak pengisian terakhir) × √(purata $BBLX dipegang dalam snapshot itu)**. Bermain dan memegang kedua-duanya diperlukan.
- Setiap ganjaran dibundarkan ke bawah kepada lamport penuh, jadi pengisian tidak pernah membayar lebih daripada pool. Peraturan itu [dibuktikan dalam Lean](../developers/lean).
- Menjual menghentikan apa yang akan datang tetapi mengekalkan apa yang sudah diperoleh. Tiada apa yang luput.
- Ganjaran terus ke wallet terikat; tiada apa untuk dituntut.
