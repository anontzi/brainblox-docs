# Vault di mainnet

<p class="sub">BloxVault anda di Solana mainnet, langkah demi langkah: buat, isi, hantar, swap dan tutup. Setiap order ditandatangani di luar talian dengan kunci ML-DSA-44 anda, dan hanya kunci itu boleh menggerakkan vault.</p>

## Sebelum mula

- Buka [brainblox.world/bunker](https://brainblox.world/bunker) dan log masuk dengan PIN anda. Ia kunci ML-DSA-44 yang sama seperti dalam permainan: satu kunci, satu vault.
- Tekan **Vault** di bahagian atas kanan. Menu **Network** di sebelahnya menunjukkan **Mainnet**. Pilih Devnet untuk mencuba semuanya dahulu dengan SOL ujian.
- Sediakan wallet dengan sedikit SOL dan sekurang-kurangnya 690 $BBLX.

## Buat vault anda

<div class="steps">

### Hantar SOL ke alamat vault anda
Vault menunjukkan alamat vault anda dan kod QR. Hantar sekurang-kurangnya **0.069 SOL** dari mana-mana wallet. Kira-kira **0.053 SOL** daripadanya menjadi deposit rent vault (lihat [kenapa rent](#kenapa-deposit-rent)); ia dipulangkan apabila anda menutup vault.

<Fig src="/img/vault-make.webp" caption="Alamat vault anda dan jumlah yang perlu dihantar." />

### Aktifkan
Apabila alamat itu sudah cukup, tekan **Activate my vault**. Kunci awam ML-DSA anda dikunci ke dalam vault, selama-lamanya. Relayer kami membayar yuran transaksi, jadi anda tidak perlu apa-apa lagi.

<Fig src="/img/vault-activate.webp" caption="Sedia untuk diaktifkan." />

### Tambah $BBLX untuk burn
Hantar sekurang-kurangnya **690 $BBLX** ke **alamat vault yang sama** (wallet anda meletakkannya sendiri dalam akaun $BBLX vault). Setiap order membakar 69 $BBLX, jadi 690 cukup untuk 10 order. Vault memberi amaran apabila tinggal 3 order atau kurang, dan Send menunggu sehingga anda menambah.

<Fig src="/img/vault-open.webp" caption="Vault terbuka: SOL yang boleh digunakan, USDC dan $BBLX." />

</div>

SOL, USDC dan $BBLX semuanya dihantar ke alamat vault yang sama. Hantar dari wallet: sesetengah exchange tidak menghantar ke alamat program.

## Swap

<div class="steps">

### Pilih apa yang masuk dan apa yang keluar
Tekan **Swap**. Pilih SOL atau USDC dan jumlahnya, kemudian token yang anda mahu dan ke mana ia pergi. SOL ⇄ USDC boleh masuk ke vault anda atau ke mana-mana alamat; SOL atau USDC ke token lain terus ke sesuatu alamat.

### Dapatkan harga
**Get the price** bertanya kepada Jupiter. Slippage ditetapkan untuk anda, paling banyak 3%. Order menetapkan jumlah paling sedikit yang anda terima: jika harga melepasinya, swap tidak berjalan dan tiada apa-apa keluar dari vault anda. Jika Jupiter tiada laluan dari USDC ke token yang anda pilih (USDC ke $BBLX, yang hanya didagangkan dengan SOL), bunker akan memberitahu anda: swap USDC → SOL dahulu, kemudian SOL → token itu.

<Fig src="/img/vault-swap-price.webp" caption="Harga Jupiter, jumlah minimum yang diterima dan yuran." />

### Putuskan internet dan tandatangan dengan PIN
Matikan internet (Wi-Fi mati atau mod pesawat) dan tandatangan. Kunci anda tidak pernah menyentuh rangkaian.

<Fig src="/img/vault-swap-pin.webp" caption="Menandatangani di luar talian." />

### Kembali dalam talian: hantar ke yard
Hidupkan semula internet dan tekan **Post to the yard**. Order masuk ke yard open relay di Solana Edgenet, ditandatangani dengan kunci yang sama. Sesiapa sahaja boleh melaksanakannya di [halaman open relay](https://brainblox.world/openrelay) dan memperoleh yurannya; jika tiada sesiapa dalam 120 saat, relayer kami yang melaksanakannya. Order swap tamat tempoh 10 minit selepas ditandatangani. Jika Edgenet sibuk, bunker akan mencuba semula sendiri beberapa kali; jika masih gagal, tekan **Post to the yard** sekali lagi sebentar lagi. Pesanan anda kekal ditandatangani, dan menghantarnya dua kali tidak mendatangkan masalah.

<Fig src="/img/vault-yard.webp" caption="Dalam yard: sesiapa sahaja boleh melaksanakannya." />

</div>

<Fig src="/img/vault-swapped.webp" caption="Selesai: USDC sudah dalam vault." />

## Hantar

**Send**, kemudian SOL atau USDC, alamat dan jumlah. Tandatangan di luar talian dengan PIN, kemudian hantar ke yard, sama seperti swap. Order hantar atau tutup tamat tempoh satu jam selepas ditandatangani, dan tiada sesiapa boleh menukar alamat, jumlah atau yurannya.

<Fig src="/img/vault-send-usdc.webp" caption="Menghantar USDC ke sesuatu alamat." />

## Tutup

**Close vault** memulangkan semuanya ke alamat yang anda pilih: semua SOL termasuk deposit rent, semua USDC, dan baki $BBLX anda selepas 69 yang terakhir dibakar. Penutupan mengambil paling banyak 1 SOL tambah rent; jika vault memegang lebih, bunker menandatangani order hantar untuk bakinya dahulu, kemudian penutupan, semuanya dengan satu PIN, dan ia berjalan mengikut turutan.

<Fig src="/img/vault-close.webp" caption="Tutup: pilih ke mana semuanya pergi." />

Kunci yang sama boleh membuka semula vault kemudian: hantar SOL ke alamat yang sama dan aktifkan. Order yang ditandatangani sebelum penutupan tidak akan boleh berjalan.

## Yuran

Seluruh yuran pergi kepada sesiapa yang melaksanakan order. Brainblox tidak mengambil apa-apa. Pelaksana juga membayar yuran transaksi Solana.

| Order | Yuran kepada pelaksana | Dibakar |
|---|---|---|
| Hantar SOL | 0.001 SOL + 0.1% daripada SOL yang dihantar | 69 $BBLX |
| Hantar USDC | 0.001 SOL + 0.1% daripada USDC yang dihantar, dibayar dalam USDC | 69 $BBLX |
| Swap SOL → USDC atau mana-mana token | 0.001 SOL + 0.1% daripada SOL yang ditukar | 69 $BBLX |
| Swap USDC → SOL | 0.001 SOL + 0.1% daripada SOL minimum yang anda terima | 69 $BBLX |
| Swap USDC → token lain | 0.001 SOL + 0.1% daripada USDC yang ditukar, dibayar dalam USDC | 69 $BBLX |
| Tutup | 0.001 SOL + 0.1% daripada SOL yang keluar, tidak termasuk rent | 69 $BBLX |

Apabila alamat tujuan belum mempunyai akaun untuk token itu, pelaksana membuatnya dan yuran menampungnya: kira-kira **0.00075 SOL** lagi. Bunker menunjukkan setiap yuran sebelum anda menandatangan.

Contoh: swap 0.1 SOL kepada USDC ke dalam vault anda berharga 0.0011 SOL dan membakar 69 $BBLX.

## Kenapa deposit rent

Solana hanya menyimpan sesuatu akaun selagi ia memegang baki minimum mengikut saiznya, dipanggil rent. Vault menyimpan kunci awam ML-DSA-44 anda on-chain (kira-kira 20 KB), jadi minimumnya kira-kira **0.053 SOL** pada kadar hari ini. SOL itu kekal dalam vault sebagai deposit, bukan yuran: anda tidak boleh membelanjakannya selagi vault terbuka, dan penutupan memulangkannya kepada anda bersama yang lain.

## Had

| | |
|---|---|
| Satu order | paling banyak 1 SOL atau 100 USDC, termasuk yuran |
| Satu penutupan | paling banyak 1 SOL tambah rent (vault yang lebih besar ditutup dengan beberapa order, satu PIN) |
| Slippage | mengikut harga Jupiter, paling banyak 3% |
| Order swap | tamat tempoh 10 minit selepas ditandatangani |
| Order hantar atau tutup | tamat tempoh satu jam selepas ditandatangani |
| Ke dalam vault | hanya SOL, USDC dan $BBLX; token lain terus ke sesuatu alamat |

::: warning Belum diaudit
Program ini ialah verified build di Solana mainnet ([`3Uf6QVa2…`](https://solscan.io/account/3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743)) tetapi belum diaudit. Gunakan jumlah yang kecil. Ia juga muktamad: upgrade authority-nya telah [dibatalkan](https://solscan.io/tx/5KesMnJJwJv5CbUb6wSENCy1ZKR4gCn3E9Qc5Z4trvU7qGyTJ65qtqCuFRkkXU9pe8CV4VoqPPnaM18dSRd4af6u), jadi tiada sesiapa, termasuk pasukan kami, boleh mengubahnya.
:::

::: danger Simpan 24 perkataan anda
Tiada pemulihan. Jika kunci hilang, isi vault juga hilang.
:::

Lagi tentang cara ia berfungsi: [Vaults](../openrelay/vaults), [Orders](../openrelay/orders), [Yard dan halaman open relay](../openrelay/yard).
