# Roadmap

<p class="sub">Apa yang aktif, apa yang sedang dibina dan apa seterusnya. Roadmap penuh dengan setiap item ada di <a href="https://brainblox.world/roadmap">brainblox.world/roadmap</a>.</p>

## Aktif

- **Q404 Spark di Solana mainnet**: model sembang kami 20 MB, 28,928 kepingan; setiap blok dalam permainan memaut ke transaksinya.
- **Card hunt**, acara terhad, sedang berlangsung hingga 2 Januari 2027, 13:26 UTC: 20 kad koleksi sebenar yang telah digred, termasuk kad Pokémon, dipegang sebagai NFT di Solana dan disembunyikan dalam permainan. Kumpulkan huruf B R A I N B L O X bagi sesuatu kad untuk memenanginya. Anda perlu memegang 1.5 juta $BBLX. Tiada sambungan wallet: anda tampal alamat anda dan kad dihantar ke sana. [Main](https://brainblox.world/play.html). Tiada kaitan dengan atau sokongan daripada Pokémon.
- Main dalam pelayar dan dari terminal, dengan tiga otak on-chain
- Log masuk pasca-kuantum dengan kunci ML-DSA-44 dan PIN, misi bertandatangan, XP dan leaderboard
- Bunker: swap dalam permainan, di brainblox.world/bunker dan sebagai app tersendiri, dengan Assistant
- Brainblox Q404-0.1 di mainnet, npm dan Hugging Face
- **BloxVault di Solana mainnet**: simpan SOL, USDC dan $BBLX, hantar, swap melalui Jupiter dan tutup dari brainblox.world/bunker, dengan [open relay](../openrelay/) yang boleh dijalankan sesiapa sahaja
- **BloxVault v2**: setiap pesanan memerlukan dua tandatangan, satu daripada wallet Solana anda dan satu daripada kunci ML-DSA-44 anda. Aktif di mainnet dan muktamad, dengan [bounty](https://brainblox.world/bounty) 10 SOL dibuka. Ia menghantar SOL dan menutup vault. [GitHub](https://github.com/anontzi/bloxvault-bounty) Vault bounty kedua untuk TAO berjalan pada program yang sama.
- Teach Q404, wallet ganjaran dan snapshot
- Brainblox Lite di Minecraft Java
- [Lean checks](../developers/lean) secara berasingan
- **Core di devnet**: kesemua 380,370 kepingan telah dimuat naik, setiap satu diterima hanya selepas program kami mengesahkan tandatangannya on-chain.

## Sedang dibina

- **Open relay dalam permainan**: terminal Vault dalam bunker permainan, untuk vault yang sama yang sudah aktif di halaman bunker. [Cara ia berfungsi](../openrelay/)
- **BloxVault v3**: pintu dua tandatangan yang sama, dibuka kepada DeFi. Bermula sekarang dengan perps di Percolator serta deposit dan pengeluaran peribadi. v2 kekal tanpa perubahan. Kod perps sedang dibina: [brainblox-perps](https://github.com/anontzi/brainblox-perps), diuji secara lokal, belum dideploy.
- **Deposit dan pengeluaran peribadi** dengan Privacy Cash: setiap vault mendapat wallet baharu, dan wang masuk serta keluar melalui pool, tidak pernah terus dari atau ke wallet utama anda. Reka bentuk dan modul pertama sudah siap; seterusnya ujian dengan SOL sebenar. Belum diaudit. Ia akan dimasukkan ke dalam BloxVault v3.
- **Terminal CHECK** dalam bunker. [Pratonton](../developers/check-terminal)

## Dirancang

- Pembayaran ganjaran, selepas peraturan akhir diumumkan
- Seterusnya di v3: LP farming, pinjaman, swap, USDC dan banyak lagi. Kami juga meneroka privasi Helius (Rings)
- Rantaian lain (masih dikaji): syiling dari rantaian lain masuk ke vault anda dan keluar melalui swap. Kemudian kami mahu mengkaji cara menggerakkan sesuatu di rantaian lain dengan arahan yang anda tandatangani di Solana. Arahan masih disemak di Solana dengan kunci ML-DSA-44 anda, tetapi apa-apa yang dipegang di rantaian lain juga bergantung pada pautan antara rantaian

Item yang dirancang ialah rancangan, bukan janji. Setiap perubahan dicatat dalam [changelog](./changelog).
