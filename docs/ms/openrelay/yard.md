# Yard dan halaman open relay

<p class="sub">Siarkan order bertandatangan anda di yard awam di Solana Edgenet. Sesiapa boleh melaksanakannya dari halaman open relay dengan wallet sendiri dan mendapat fee. Tiada siapa melaksanakannya dalam 120 saat? Relayer rasmi akan melaksanakannya.</p>

## Yard

Order bertandatangan disiarkan sebagai memo di Solana Edgenet: `brainblox openrelay devnet | ` (atau `mainnet`) diikuti base64 order dan tandatangannya. Ia ialah transaksi ML-DSA asli (SIMD-0759) yang ditandatangani dan dibayar dengan **kunci ML-DSA anda sendiri**: tiada wallet Ed25519, tiada pelayan kami. Setiap siaran menyenaraikan akaun yard `sha256("brainblox open relay yard v1")`, jadi satu pertanyaan menemui setiap order.

Satu siaran kira-kira 7.4 KB, di bawah had 8,192 bait Edgenet, dan menggunakan kira-kira 1.2 juta compute unit, kerana program memo menyemak setiap bait.

::: info Kenapa Edgenet
Hari ini hanya Edgenet menerima transaksi yang ditandatangani dan dibayar oleh kunci ML-DSA. Order anda tetap ditandatangani di luar talian, dan dana bergerak di tempat vault anda berada: di mainnet (devnet jika anda memilihnya untuk mencuba dengan SOL ujian). Apabila ML-DSA asli sampai ke mainnet (disasarkan Februari 2027), yard juga boleh berpindah ke sana.
:::

## Halaman

Halaman open relay menyenaraikan order di yard dan melaksanakannya dengan mana-mana wallet Wallet Standard yang menandatangani transaksi v1 Backpack dan Jupiter Wallet menandatangani transaksi v1, jadi dengan salah satunya dipasang halaman terus menunjukkan **Connect Backpack** atau **Connect Jupiter Wallet**. Phantom dan MetaMask setakat ini hanya menandatangani legacy dan v0, sedangkan order vault memerlukan v1 (kira-kira 2.7 KB, melebihi 1,232 bait v0), jadi halaman menunjukkannya berwarna kelabu sebagai "can't sign v1 yet". Tanpa wallet v1, order tetap berjalan: relayer rasmi melaksanakan mana-mana order yang tiada siapa ambil dalam 120 saat, dan sesiapa boleh menjalankan relayer sendiri daripada repo.

<Fig src="/img/openrelay-page.webp" caption="Halaman open relay: order terbesar dahulu, amaran pada mana-mana vault yang memegang lebih daripada 1 SOL." />

- Order yang belum dilaksanakan datang dahulu, **yang terbesar dahulu**. Order yang sudah dilaksanakan kekal tersenarai di bawah **Executed**; yang luput datang terakhir.
- Status: **Ready**, **Waiting for an earlier order**, **Executed**, **Expired**.
- **Execute** mensimulasikan order dahulu, jadi order yang akan gagal tidak meminta apa-apa daripada wallet anda. Kemudian wallet anda menandatangani, anda membayar fee Solana, dan program membayar anda fee order itu.
- Jika dua orang melaksanakan order yang sama, yang pertama sampai mendapat fee; yang lain ditolak, biasanya oleh semakan sebelum apa-apa dihantar.

<Fig src="/img/openrelay-executed.webp" caption="Diuji di devnet: order dari yard Edgenet sebenar, dilaksanakan dari halaman dan ditanda Executed." />

## Relayer rasmi atau open relay?

| | Relayer rasmi | Open relay |
|---|---|---|
| Siapa yang menghantar | relayer kami, secara automatik | sesiapa, secara manual |
| Kelajuan | beberapa saat | bila-bila seseorang melaksanakannya |
| Bagaimana order bergerak | terus ke relayer | yard awam di Edgenet |
| Jika pelayan kami gagal | tidak berjalan | tetap berjalan |
| Boleh menahan order anda | ya, dengan tidak menghantarnya | tidak, sesiapa boleh menghantarnya |

Order yang sama boleh melalui kedua-dua cara; yang pertama sampai berjalan dan yang lain ditolak.

::: warning Awam sebelum berjalan
Order di yard adalah awam sebelum berjalan. Itulah yang membolehkan sesiapa melaksanakannya; ia tidak peribadi. Edgenet boleh ditetapkan semula: order yang masih menunggu perlu disiarkan semula, dan setiap order akan luput juga.
:::
