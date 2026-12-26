# Main dalam pelayar

<p class="sub">Buka permainan, pilih AI yang hendak dibina semula, biarkan ia dimuatkan dari rantaian, kemudian matikan internet dan main.</p>

<div class="steps">

### Buka permainan
Pergi ke [brainblox.world](https://brainblox.world) dan tekan **Run in this browser**.

### Pilih otak
Tiga kad, yang paling kecil dahulu. Setiap satu ialah model yang disimpan di Solana.

<Fig src="/img/three-brains.webp" caption="Pemilih: Q404 (milik kami), Lite dan Core." />

- **Brainblox Q404-0.1**: 3.8 MB, di Solana mainnet. Halaman memuatkan `q404.bin` dan membandingkan sha256nya dengan manifest yang ditandatangani oleh kunci ML-DSA-44 kami di mainnet. Sembangnya menerima order swap.
- **Lite**: SmolLM2-135M, 105.5 MB. Cepat dimuatkan dan perlukan sedikit memori. Pilihan terbaik dalam pelayar dan telefon.
- **Core**: Qwen3.5-0.8B, 533 MB. AI yang lebih pintar, tetapi perlukan kira-kira 1 GB memori.

### Biarkan ia dibina semula
Untuk Lite dan Core, halaman membaca setiap transaksi dalam senarai model di Solana Edgenet, menyemak setiap kepingan dan sha256 seluruh fail, lalu memuatkan AI ke dalam tab. Kepingan disimpan dalam pelayar sebaik tiba, jadi tab yang ditutup akan bersambung dari tempat ia berhenti, dan lawatan seterusnya memuatkan salinan yang disimpan dalam beberapa saat.

### Matikan internet
Permainan meminta anda pergi ke luar talian. **Play offline** hanya berfungsi apabila internet dimatikan; anda perlukannya semula hanya untuk menyegerakkan XP.

<Fig src="/img/offline-gate.webp" caption="Model dan permainan berjalan di komputer anda." small />

### Buat kunci anda dan main
Sebelum permainan pertama, anda membuat (atau memulihkan) [kunci ML-DSA-44](../key/) anda, kemudian memilih watak.

<Fig src="/img/character-picker.webp" caption="Pilih watak anda: Toly, Mert, Alon, Cat atau Dog." />

</div>

::: tip Edgenet ditetapkan semula
Solana menetapkan semula Edgenet dari semasa ke semasa. Jika kepingan pertama sudah tiada, halaman memberitahu serta-merta, menunjukkan kemajuan muat naik semula dan menawarkan [arahan terminal](./terminal). Salinan yang sudah disimpan dalam pelayar anda tetap dimuatkan.
:::
