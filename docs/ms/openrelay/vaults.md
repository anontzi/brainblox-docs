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

::: danger Simpan 24 perkataan anda
Tiada pemulihan. Jika kunci hilang, apa yang dipegang vault juga hilang.
:::
