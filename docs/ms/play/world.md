# Dunia

<p class="sub">Satu blok ialah satu bait model. Fail yang sama sentiasa membina dunia yang sama.</p>

<Fig src="/img/q404-world.webp" caption="Dunia yang dibina daripada bait-bait Q404." />

## Bagaimana bait menjadi blok

- Fail model dipotong kepada **chunk**, disusun dalam grid dengan laluan di antaranya.
- **Warna** sesuatu bait datang daripada nilainya: digit heks pertama memilih rona, yang kedua kecerahan. Bait sifar berwarna kelabu.
- **Ketinggian** blok bertambah untuk sesetengah nilai, jadi dunia mempunyai tekstur.
- **Papan tanda** di hadapan setiap chunk menyatakan kepingan on-chain yang terkandung di dalamnya.

## Dari transaksi mana sesuatu blok datang

Tuju ke sebuah blok: kad menunjukkan nombor kepingan dan id transaksinya. Tekan **O** (di telefon, ketik kad blok) untuk membuka transaksi itu dalam explorer Solana. Ia perlukan internet, jadi hanya berfungsi semasa dalam talian.

Ini hanya ditunjukkan apabila sha256 seluruh model yang dimuatkan sepadan dengan yang on-chain. Fail lain akan menunjukkan "Not the file on chain".

## Rupa

Skrin mula mempunyai suis **Look**: **V2 High**, **V2 Lite** atau **Classic**. V2 hanya menukar rupa dunia: langit dan awan, cahaya matahari dan bayang lembut, sungai bertebing rumput di celah antara chunk, jambatan kayu, pokok, berenang, dan bunker dilukis sebagai ibu pejabat kecil. Permainannya sama dalam ketiga-tiganya. `?look=high|lite|classic` dalam alamat juga menetapkannya; telefon bermula dalam Lite.

## Glitch

Glitch merah jambu melompat di sekeliling anda; ia tidak pernah mencederakan anda. Setiap glitch yang anda tembak jatuh memberi +1 XP. Tembakan menuju ke tempat crosshair.

## Bunker

Sebuah bunker konkrit terletak kira-kira 100 blok dari titik mula. Tekan **E** di pintu untuk turun ke bilik, tempat terminal Swap dan Rewards berada. Lihat [Bunker](../bunker/).
