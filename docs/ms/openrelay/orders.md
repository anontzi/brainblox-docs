# Orders

<p class="sub">Order ialah 158 bait (versi 1), 238 bait (versi 2) atau 279 bait (versi 3, dengan USDC dan swap), ditandatangani di luar talian dengan ML-DSA-44. Program membaca bait yang sama dan menyemak setiap medan sebelum apa-apa bergerak.</p>

## Medan

| Bait | Medan | Apa yang disemak program |
|---|---|---|
| 0–18 | `"brainblox-openrelay"` | mesti sepadan |
| 19 | versi, `1` | mesti sepadan |
| 20 | rangkaian: `1` devnet, `2` mainnet | mesti rangkaian yang program itu dibina untuknya |
| 21–52 | alamat program | mesti program ini |
| 53–84 | alamat vault | mesti vault dalam arahan |
| 85–92 | nombor order | mesti nombor seterusnya vault; ia naik satu apabila order berjalan |
| 93–100 | luput (saat unix) | ditolak selepas masa ini |
| 101 | jenis: `1` hantar SOL, `2` tutup vault | jenis yang tidak diketahui ditolak |
| 102–133 | destinasi | mesti akaun destinasi dalam arahan |
| 134–141 | jumlah (lamport) | dihantar ke destinasi; `0` untuk penutupan |
| 142–149 | fee (lamport) | dibayar kepada penghantar order |
| 150–157 | minimum diterima | swap: paling sedikit yang mesti diterima destinasi; `0` untuk order versi 3 yang lain |
| 158–189 | mint token yang dibakar (versi 2) | dibakar daripada akaun token vault; semua sifar jika tiada |
| 190–197 | jumlah dibakar (versi 2) | unit token mentah; di mainnet bunker menulis 69 $BBLX |
| 198–229 | alamat platform (versi 2) | menerima yuran platform; semua sifar jika tiada |
| 230–237 | yuran platform (versi 2) | lamport; bunker menulis 0 |
| 238 | apa yang keluar dari vault (versi 3) | `0` SOL, `1` USDC |
| 239–270 | token yang dibeli swap (versi 3) | mint-nya; semua sifar untuk SOL |
| 271–278 | yuran dalam USDC (versi 3) | unit mentah, dibayar kepada penghantar order apabila USDC keluar dari vault |

Order versi 1 berjalan pada program devnet yang digunakan semua orang (`eyr2uY8w…`). Order versi 2 berjalan pada program mainnet dan salinan ujiannya di devnet (`92cERu4E…`); pembakaran dan yuran platform ditandatangani seperti yang lain, jadi tiada siapa boleh melangkau atau mengubahnya.

Order versi 3 berjalan pada program mainnet: kind `3` menghantar USDC, kind `4` menukar SOL atau USDC melalui Jupiter untuk sekurang-kurangnya minimum diterima. Pelaksana swap memilih laluannya; program menyemak bahawa tidak lebih daripada jumlah itu keluar dari vault dan sekurang-kurangnya minimum tiba.

Tandatangan ialah 2,420 bait. Arahan `Execute` ialah 2,579 bait (2,659 untuk versi 2), jadi ia dihantar sebagai transaksi v1 (sehingga 4,096 bait, aktif di mainnet sejak September 2026). Satu order dengan semakan ML-DSAnya menggunakan kira-kira 275,000 compute unit.

## Kenapa setiap medan ada

- **Program, rangkaian dan vault** menghalang order digunakan di tempat lain.
- **Nombor order** menghalang ulangan: setiap order berjalan sekali, mengikut urutan. Order yang ditolak tidak menghabiskan nombornya.
- **Luput** menghalang sesiapa menyimpan order dan menghantarnya jauh kemudian.
- **Destinasi, jumlah dan fee** ditandatangani, jadi tiada sesiapa boleh menukar ke mana SOL pergi atau menaikkan fee mereka sendiri.

## Kod ralat

| Kod | Nama | Maksud |
|---|---|---|
| 3 | WrongVaultAddress | alamat vault tidak sepadan dengan kunci |
| 4 | VaultExists | vault sudah dibuat |
| 5 | NotAVault | bukan vault yang terbuka |
| 6 | WrongDomain | bukan order Brainblox |
| 7 | WrongNetwork | ditandatangani untuk rangkaian lain |
| 8 | WrongProgram | ditandatangani untuk program lain |
| 9 | WrongVault | ditandatangani untuk vault lain |
| 10 | UnknownKind | jenis order tidak diketahui |
| 11 | WrongDestination | destinasi lain daripada yang ditandatangani |
| 12 | WrongOrderNumber | sudah dibuat, atau belum gilirannya |
| 13 | Expired | order sudah luput |
| 14 | BadSignature | tandatangan tidak sepadan dengan kunci vault |
| 15 | NotEnoughFunds | lebih daripada yang dipegang vault, atau rentnya |
| 16 | BadOrder | order tutup dengan jumlah |
| 17 | TooBig | lebih daripada 1 SOL atau 100 USDC dalam satu order |
| 18 | BadTokenAccounts | akaun token yang salah untuk order ini |
| 19 | NotEnoughTokens | vault memegang kurang token daripada yang diperlukan order |
| 20 | BadSwap | laluan swap melakukan sesuatu yang tidak dibenarkan |
| 21 | TooLittleOut | swap memberi kurang daripada minimum yang ditandatangani |

Spesifikasi penuh: [ORDER.md](https://github.com/anontzi/brainblox-openrelay/blob/main/ORDER.md)
