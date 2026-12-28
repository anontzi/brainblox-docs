# Had dan keselamatan

<p class="sub">Belum diaudit. Buat masa ini, simpan paling banyak 1 SOL dalam vault.</p>

> Halaman ini tentang program open relay yang pertama. BloxVault v2 tiada had bagi setiap order: lihat [Bounty](./bounty).

## Had 1 SOL

- Satu order mengambil paling banyak **1 SOL** dari vault, jumlah dan fee sekali.
- Penutupan mengambil paling banyak **1 SOL tambah rent vault itu sendiri**; vault yang memegang lebih dikosongkan dengan order hantar dahulu.
- Program menolak apa-apa yang lebih besar (ralat 17, TooBig).

Had ini tidak menghalang sesiapa menghantar lebih banyak SOL ke vault, dan pepijat boleh memintasnya. Jadi nasihat ini penting dengan sendirinya: **simpan paling banyak 1 SOL dalam vault**, dan hanya apa yang anda mampu kehilangan.

## Apa yang boleh dan tidak boleh dibuat oleh penghantar order anda

| Tidak boleh | Boleh |
|---|---|
| menukar jumlah, destinasi atau fee | memilih untuk tidak menghantarnya, dan kemudian orang lain boleh |
| menjalankannya dua kali | mendapat fee yang anda tulis dalam order |
| menggunakannya pada vault atau rangkaian lain | |
| menandatangani order untuk vault anda dengan kunci lain | |

## Apa yang diliputi ujian

23 ujian dijalankan terhadap program sebenar: jumlah, destinasi atau fee yang diubah, akaun destinasi selain yang ditandatangani, ulangan, order luput, order untuk vault, program atau rangkaian lain, tandatangan dari kunci lain, jenis tidak diketahui, mengambil lebih daripada yang dipegang vault atau rentnya, had 1 SOL, menggantikan kunci vault, SOL yang dihantar sebelum vault wujud, menutup vault, dan order lama selepas vault ditutup dan dibuka semula. Ujian hujung ke hujung di devnet dan Edgenet meliputi membuat vault, menghantar, yard dan melaksanakan dari halaman.

Belum diliputi: fuzzing dan semakan formal peraturan order.

## Saiz transaksi

Swap ialah order yang paling besar: order dan tandatangan ML-DSA-44-nya mengambil kira-kira 2.7 KB, dan setiap akaun dalam laluan Jupiter ditulis sepenuhnya, kerana transaksi v1 tiada address lookup tables. Solana mengehadkan transaksi v1 kepada 4,096 bait, jadi pelaksana meminta laluan Jupiter dengan sedikit akaun, dan meminta semula dengan lebih sedikit jika transaksi masih terlalu besar. Oleh itu swap kadangkala mengambil laluan yang sedikit kurang baik; jumlah minimum yang ditandatangani tetap terjamin.

SIMD-0742 akan menaikkan had v1 kepada 8,192 bait. Kami berkongsi data mainnet kami dalam [perbincangan SIMD #795](https://github.com/solana-foundation/solana-improvement-documents/discussions/795).

## Kunci

Kunci rahsia ML-DSA anda tidak pernah meninggalkan peranti yang menandatangani; program hanya melihat kunci awam dan tandatangan. Tiada pemulihan: simpan 24 perkataan anda.

Jumpa masalah? Buka issue tanpa butirannya dan minta cara peribadi untuk menghantarnya, atau hubungi [@brainbloxsol](https://x.com/brainbloxsol).
