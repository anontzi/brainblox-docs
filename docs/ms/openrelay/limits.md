# Had dan keselamatan

<p class="sub">Belum diaudit. Buat masa ini, simpan paling banyak 1 SOL dalam vault.</p>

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

23 ujian dijalankan terhadap program sebenar: jumlah, destinasi atau fee yang diubah, akaun destinasi selain yang ditandatangani, ulangan, order luput, order untuk vault, program atau rangkaian lain, tandatangan dari kunci lain, jenis tidak diketahui, mengambil lebih daripada yang dipegang vault atau rentnya, had 1 SOL, menggantikan kunci vault, SOL yang dihantar sebelum vault wujud, menutup vault, dan order lama selepas vault ditutup dan dibuka semula. Ujian hujung ke hujung di devnet dan Edgenet meliputi membuat vault, menghantar, board dan melaksanakan dari halaman.

Belum diliputi: fuzzing dan semakan formal peraturan order.

## Kunci

Kunci rahsia ML-DSA anda tidak pernah meninggalkan peranti yang menandatangani; program hanya melihat kunci awam dan tandatangan. Tiada pemulihan: simpan 24 perkataan anda.

Jumpa masalah? Buka issue tanpa butirannya dan minta cara peribadi untuk menghantarnya, atau hubungi [@brainbloxsol](https://x.com/brainbloxsol).
