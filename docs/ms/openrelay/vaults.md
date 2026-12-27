# Vaults

<p class="sub">Satu pengguna, satu vault: akaun milik program yang hanya patuh kepada kunci ML-DSA-44 anda.</p>

## Alamat

Vault ialah PDA program: `["vault", sha256(your ML-DSA-44 public key)]`. Satu kunci mempunyai tepat satu alamat vault, dan ia diketahui di luar talian, sebelum apa-apa berada on-chain.

## Buat vault

<div class="steps">

### Hantar SOL ke alamat itu
Dari mana-mana wallet, atau terus dari exchange. Kira-kira **0.053 SOL** daripadanya menjadi deposit rent vault pada kadar hari ini; anda mendapatnya semula apabila menutup vault. SOL yang dihantar sebelum vault wujud akan disimpan.

### Aktifkan
Satu transaksi v1: tiga langkah `GrowVault` (Solana membenarkan program membesarkan akaun sebanyak 10,240 bait setiap arahan, dan kunci yang disediakan ialah 20,544 bait) dan `LockVault`, yang mengunci kunci awam anda selama-lamanya. Sesiapa boleh membayarnya; jika alamat sudah memegang rent, pembayar hanya membayar fee transaksi. Relayer kami melakukannya untuk anda.

### Gunakannya
Sejak itu, setiap order ditandatangani dengan kunci ML-DSA anda sahaja.

</div>

## Tutup vault

Order tutup menghantar semua yang dipegang vault, termasuk rentnya, ke alamat pilihan anda, tolak fee untuk penghantar. Rekod 16 bait ditinggalkan dengan nombor order seterusnya, jadi jika kunci yang sama membuka vault semula, order yang ditandatangani sebelum penutupan tidak boleh berjalan. Penutupan mengambil paling banyak 1 SOL tambah rent vault; hantar sebahagian dahulu jika ia memegang lebih.

## Yuran dan pembakaran $BBLX

| | Devnet | Mainnet |
|---|---|---|
| Yuran kepada pelaksana | 0.00001 SOL | 0.001 SOL tambah 0.1% daripada jumlah yang dihantar oleh order |
| Dibakar setiap order | tiada | 69 $BBLX daripada vault anda |
| Format order | versi 1 | versi 3 |

Seluruh yuran pergi kepada sesiapa yang melaksanakan order; Brainblox tidak mengambil apa-apa. Di mainnet, vault anda juga menyimpan $BBLX untuk pembakaran: sejurus selepas mengaktifkan, hantar sekurang-kurangnya **690 $BBLX** ke alamat vault anda, sama seperti untuk SOL (wallet anda meletakkannya dalam akaun $BBLX vault itu sendiri) (cukup untuk 10 order). Bunker memberi amaran apabila tinggal 3 order atau kurang, dan Send menunggu sehingga anda menambah baki. Penutupan membakar 69 dan memulangkan baki $BBLX anda bersama SOL.

Vault yang memegang lebih daripada yang boleh diambil satu order (1 SOL) juga ditutup sekali gus: bunker menandatangani order hantar untuk bakinya dahulu, kemudian penutupan, semuanya dengan satu PIN, dan ia dijalankan mengikut urutan.

## USDC dan swap (mainnet)

Di mainnet, vault memegang **USDC** selain SOL, dan menukar melalui **Jupiter** terus dari vault. Hantar SOL, USDC dan $BBLX ke alamat vault yang sama dari wallet (sesetengah exchange tidak menghantar ke alamat program).

| Anda tukar | Ke mana |
|---|---|
| SOL ⇄ USDC | ke dalam vault anda, atau ke mana-mana alamat |
| SOL atau USDC → mana-mana token lain | terus ke satu alamat |

Bunker meminta harga daripada Jupiter dahulu, dengan slippage dinamik paling banyak 3%, kemudian anda menandatangan di luar talian. Order menyatakan paling sedikit yang anda dapat: jika harga jatuh melepasinya, swap tidak berjalan dan tiada apa keluar dari vault anda. Ia tamat dalam 10 minit. Satu order menukar paling banyak 1 SOL atau 100 USDC.

Yuran pergi kepada pelaksana: 0.001 SOL tambah 0.1% daripada apa yang keluar dari vault (dalam USDC apabila ia USDC; untuk USDC → SOL, 0.1% daripada SOL yang anda terima), tambah kira-kira 0.00075 SOL (sewa akaun pada kadar semasa) apabila alamat itu perlukan akaun token baharu. Setiap order membakar 69 $BBLX. Penutupan juga memulangkan USDC anda.

::: danger Simpan 24 perkataan anda
Tiada pemulihan. Jika kunci hilang, apa yang dipegang vault juga hilang.
:::
