# Keluar dari Vault v1 (terminal)

<p class="sub">Vault v1 sedang ditamatkan. Aplikasi web berpindah ke Vault v3, dan selepas itu v1 tiada halaman web. Dana anda kekal milik anda: keluarkan melalui terminal bila-bila masa.</p>

## Apa yang diperlukan

- 24 perkataan Vault v1 anda.
- Alamat wallet Solana yang akan menerima semuanya.
- [Node.js](https://nodejs.org) 20 atau lebih baharu dan git.

## Jalankan

```sh
git clone https://github.com/anontzi/brainblox-openrelay.git
cd brainblox-openrelay
npm install
node tools/exit-v1.mjs
```

Skrip meminta 24 perkataan anda (tersembunyi semasa ditaip), kemudian alamat penerima. Ia menunjukkan isi vault dan apa yang akan berlaku. Tiada apa dihantar sehingga anda menaip `YES`.

## Apa yang berlaku

- Order tutup ditandatangani di komputer anda dengan kunci ML-DSA-44 anda. Perkataan dan kunci peribadi tidak dihantar ke mana-mana; relayer hanya menerima kunci awam dan order yang sudah ditandatangani.
- SOL (termasuk deposit rent), USDC dan $BBLX dihantar ke alamat anda.
- Setiap order membayar relayer 0.001 SOL tambah 0.1% daripada SOL yang dipindahkan, dan membakar 69 $BBLX.
- Vault dengan lebih kurang 1 SOL ke atas memerlukan beberapa order. Skrip menandatangani dan menghantarnya satu demi satu, jadi sediakan 69 $BBLX bagi setiap order.

## Perlu tahu

- Jika vault mempunyai kurang daripada 69 $BBLX, tiada yang dibakar dan $BBLX itu kekal di dalam. Skrip memberi amaran sebelum anda mengesahkan.
- Token selain SOL, USDC dan $BBLX yang dihantar ke alamat vault tidak dipindahkan.
- Program ini muktamad: tiada sesiapa, termasuk pasukan, boleh mengubahnya. Jika relayer kami tidak berfungsi, jalankan [relayer anda sendiri](./run-relayer) dan tambah `--relayer http://localhost:8787/mainnet`.
- Jangan sekali-kali taip 24 perkataan anda di laman web, sembang atau mesej kepada sesiapa, termasuk kami.

[exit-v1.mjs](https://github.com/anontzi/brainblox-openrelay/blob/main/tools/exit-v1.mjs) · [github.com/anontzi/brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay)
