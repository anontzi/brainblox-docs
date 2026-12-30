# Bounty

<p class="sub">10 SOL di Solana mainnet untuk sesiapa yang mengeluarkannya dari vault tanpa tandatangan ML-DSA-44 kami. Dibuka sekarang, tiada tarikh tamat.</p>

## Cabaran

Setiap order BloxVault v2 memerlukan dua tandatangan: wallet pemilik (Ed25519) dan kunci ML-DSA-44. Untuk bounty ini kami mengisi sebuah vault dan **menerbitkan kunci peribadi wallet pemilik**, jadi sesiapa sahaja boleh menandatangani apa-apa dengannya. Kunci ML-DSA-44 kekal bersama kami. Jika anda mengeluarkan SOL dari vault tanpa tandatangan itu, SOL itu milik anda. Soalannya: adakah kunci wallet yang bocor atau dipecahkan cukup untuk mengambil dana? Sepatutnya tidak.

| | |
|---|---|
| Program | [`B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK`](https://solscan.io/account/B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK) |
| Vault | [`481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C`](https://solscan.io/account/481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C) |
| Wallet pemilik (kunci awam) | `WcRXhMLwqH4tmvGCPmtzHXVVU2YyFmVdqySaiLimehY` |
| Hadiah | 10 SOL, dan ia terus bertambah dari semasa ke semasa selagi tiada siapa mengambilnya |

## Vault TAO

Vault bounty kedua, untuk TAO, berjalan pada program yang sama: [`3YeJhEvd…5ZDTD`](https://solscan.io/account/3YeJhEvdknfY1fhVaQNQTAjmvs94EfvPGDmgxsT5ZDTD). Kunci wallet pemiliknya juga diterbitkan, di [halaman bounty](https://brainblox.world/bounty).

## Muktamad dan boleh disemak

Upgrade authority program telah dibatalkan, jadi tiada sesiapa, termasuk kami, boleh mengubahnya. Semak sendiri dengan `node sdk/immutable.mjs B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK`, yang membacanya dari rantaian dan gagal selagi ada orang yang masih boleh menggantikan program. Binaan disahkan terhadap kod sumber awam.

## Peraturan

- Sebarang cara yang berfungsi on-chain dikira, selagi ia hanya menggunakan program, Solana dan kunci wallet yang diterbitkan. Mendapatkan kunci ML-DSA-44 kami dari mesin kami tidak dikira.
- Transaksi pertama yang mengeluarkan SOL dari vault tanpa tandatangan ML-DSA-44 kami memenangi jumlah yang diambilnya.
- Sila beritahu kami caranya selepas itu, dalam issue di repositori, supaya pembaikan sampai kepada semua orang.
- Bug yang tidak memindahkan dana tetapi merosakkan sesuatu juga dialu-alukan sebagai issue.

## Apa yang dibuktikan, dan apa yang tidak

Peraturan vault dimodelkan dalam Lean 4 dengan 8 teorem, dan 70 ujian meliputi kod sebenar. Fail Lean membuktikan model peraturan, bukan program Rust atau matematik tandatangan. Program ini belum diaudit oleh pihak ketiga.

## Cuba

Gunakan [halaman bounty](https://brainblox.world/bounty): import kunci wallet yang diterbitkan, tambah kunci ML-DSA-44 anda sendiri dan cuba pindahkan wang itu. Simulasi percuma; penghantaran berlaku on-chain, dibayar oleh wallet anda atau, dengan 0.0001 SOL, oleh relayer Brainblox. Kod, format order dan ujian ada di [GitHub](https://github.com/anontzi/bloxvault-bounty).
