# Cara open relay berfungsi

<p class="sub">Vault yang hanya boleh digerakkan oleh kunci ML-DSA anda, dan order yang boleh dihantar oleh sesiapa sahaja. Tiada pelayan yang perlu anda percayai. Sudah aktif di Solana mainnet: buka <a href="https://brainblox.world/bunker">brainblox.world/bunker</a> dan tekan Vault (<a href="/ms/bunker/vault">panduan langkah demi langkah</a>). Pilih Devnet dalam menu Network untuk mencubanya dengan SOL ujian.</p>

<span class="pill live">Aktif di mainnet</span> <span class="pill devnet">Devnet untuk ujian</span>

<Fig src="/img/openrelay-flow.webp" caption="Seluruh aliran: buat vault sekali, tandatangan setiap order di luar talian, hantar dengan apa-apa cara, dan program menyemak semuanya." />

## Ringkasnya

- **Vault anda hanya patuh kepada satu kunci**: kunci ML-DSA-44 anda, dikunci semasa vault dibuat. Tiada orang lain boleh menggerakkan dana anda: bukan kami, bukan relayer, bukan sesiapa yang menghantar transaksi anda.
- **Anda menandatangani order di luar talian.** Order menyatakan berapa yang hendak dihantar, ke mana, fee untuk penghantar, nombor ordernya dan bila ia luput.
- **Sesiapa boleh menghantarnya.** Relayer kami untuk sampai dengan cepat, atau yard open relay, di mana sesiapa boleh melaksanakannya dengan wallet mereka dan mendapat fee.
- **Program menyemak semuanya** sebelum mana-mana SOL bergerak, dan menolak order yang diubah, sudah digunakan, luput, atau dibuat untuk vault, program atau rangkaian lain.

## Kenapa

Order bertandatangan masih memerlukan seseorang untuk meletakkannya on-chain dan membayar fee transaksi Ed25519 Solana. Kebanyakan sistem menyelesaikannya dengan satu pelayan syarikat. Dengan open relay:

- tiada pelayan yang perlu dipercayai: jika pelayan kami gagal, sesiapa masih boleh menghantar order anda
- tiada sesiapa boleh menyekat order anda, kerana sesiapa boleh melaksanakannya
- relayer tidak boleh menipu: satu bait yang diubah merosakkan tandatangan
- pelaksana mendapat fee kecil kerana melakukannya

Tandatangan ML-DSA asli Solana (SIMD-0759) sudah aktif di Edgenet dan dijangka di mainnet pada Februari 2027. Sehingga itu, beginilah kunci ML-DSA menggerakkan dana di devnet dan mainnet.

## Status

| | |
|---|---|
| Program di devnet | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet), IDL dan security.txt diterbitkan |
| SDK, relayer, yard, halaman open relay | Siap, diuji hujung ke hujung di devnet dan Edgenet |
| Ujian | 23, setiap penipuan ditolak |
| UI di halaman bunker | Aktif di mainnet dan devnet ([panduan](/ms/bunker/vault)); dalam permainan seterusnya |
| Mainnet | Sudah live, program disahkan [`3Uf6QVa2…`](https://solscan.io/account/3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743): setiap order membakar 69 $BBLX dan membayar pelaksananya 0.001 SOL tambah 0.1% |
| Audit | Belum diaudit: satu order mengambil paling banyak 1 SOL atau 100 USDC |

Sumber: [github.com/anontzi/brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay)
