# Sumbang

<p class="sub">Docs ini terbuka. Sesiapa boleh membetulkan kesilapan, mengemas kini fakta lama atau memperbaiki terjemahan.</p>

Di bahagian bawah setiap halaman ada dua butang.

<div class="cards">
  <div class="card"><span class="tag">pull request</span><b>✏️ Sunting halaman ini</b><span class="d">Betulkan sendiri. GitHub membuka fail halaman dalam editornya dan membuat salinan docs dalam akaun anda untuk anda. Tukar teks, tekan <b>Propose changes</b>, kemudian <b>Create pull request</b>. Kami menyemak dan menggabungkannya, dan laman web dikemas kini sendiri.</span></div>
  <div class="card"><span class="tag">issue</span><b>🐞 Laporkan isu</b><span class="d">Beritahu kami apa yang salah atau tiada. Borang dibuka dengan halaman dan bahasa sudah diisi; tulis apa yang anda lihat dan kami membetulkannya.</span></div>
</div>

Anda perlukan akaun GitHub percuma untuk kedua-duanya. Anda tidak perlukan git atau memasang apa-apa.

## Apa yang menjadikan perubahan yang baik

- **Satu topik setiap perubahan.** Membetulkan salah taip dan menambah bahagian baharu ialah dua pull request.
- **Fakta mesti sepadan dengan kod.** Pautkan fail, commit atau transaksi yang menunjukkannya.
- **Ringkas.** Ayat pendek, tanpa gembar-gembur.

## Terjemahan

Docs ada dalam English, Français, Русский, 中文, Español dan Bahasa Melayu. Setiap bahasa ada folder sendiri: `docs/fr/`, `docs/ru/`, `docs/zh/`, `docs/es/`, `docs/ms/`; bahasa Inggeris berada di bahagian atas `docs/`.

Kekalkan perkara ini dalam bahasa Inggeris dalam setiap bahasa, kerana begitulah ia muncul dalam permainan dan kod:

| Kekalkan | Contoh |
|---|---|
| Istilah teknikal | vault, relayer, open relay, swap, wallet, order, outbox, yard, bunker, seed, PIN, XP, leaderboard |
| Nama | Brainblox, Q404, Lite, Core, ML-DSA-44, Solana, Edgenet, devnet, mainnet |
| Kod | arahan, nama fail, nama fungsi, alamat program, nama ralat |
| Teks permainan | butang dan mesej yang anda lihat dalam permainan, seperti **Run in this browser** |

Terjemahkan yang lain, termasuk kapsyen gambar. Apabila halaman bahasa Inggeris berubah, bahasa lain dikemas kini dalam perubahan yang sama.

Mahu bahasa baharu? Buka issue dan pilih **Translation**.

## Perubahan lebih besar

Untuk mencuba laman web di komputer anda:

```sh
git clone https://github.com/anontzi/brainblox-docs
cd brainblox-docs && npm install
npm run docs:dev
```

Kemudian buka alamat yang dicetaknya. Halaman ialah fail Markdown dalam `docs/`, gambar dalam `docs/public/img`.
