# Brainblox dalam Minecraft

<p class="sub">Model Lite sebagai dunia Minecraft Java: satu blok ialah satu bait. Mod kecil membolehkan anda bersembang dengan AI dan mencari transaksi di sebalik mana-mana blok.</p>

<Fig src="/img/minecraft-tx.webp" caption="/tx pada blok menunjukkan baitnya, kepingannya dan transaksi Solana Edgenet asalnya." />

::: info Projek peminat
Bukan produk rasmi Minecraft. Tidak diluluskan oleh atau berkaitan dengan Mojang atau Microsoft. Anda perlukan salinan Minecraft: Java Edition anda sendiri.
:::

## Pasang

Tutup launcher Minecraft dahulu (arahan enggan berjalan semasa ia terbuka), dan pastikan anda ada Node.js 20 atau lebih baharu.

<Tabs :labels="['macOS dan Linux', 'Windows']">
<Tab>

```sh
curl -fsSL https://raw.githubusercontent.com/anontzi/brainblox-minecraft/main/install.sh | bash
```

</Tab>
<Tab>

```powershell
irm https://raw.githubusercontent.com/anontzi/brainblox-minecraft/main/install.ps1 | iex
```

</Tab>
</Tabs>

Ia memasang Fabric Loader untuk Minecraft 1.21.4 dengan profil **Brainblox** tersendiri (dunia dan mod anda yang lain tidak disentuh), menambah Fabric API dan mod sembang, memuat turun dunia **Brainblox Lite**, dan memulakan AI di komputer anda.

Kemudian: launcher → profil **Brainblox** → Play → Singleplayer → **Brainblox Lite**.

## Arahan

| Arahan | Apa yang ia buat |
|---|---|
| `/ask <question>` | bertanya kepada AI yang berjalan di komputer anda; empat soalan dan jawapan terakhir disertakan, jadi soalan susulan berfungsi |
| `/tx` | bait model mana blok yang anda lihat, dan pautan ke transaksi Edgenetnya |

## Dunia

105,454,432 bait SmolLM2-135M, dipotong kepada chunk 320 × 288 bait dengan laluan batu di antaranya, kira-kira 11,090 × 10,002 blok. Warna dan ketinggian datang daripada setiap bait, seperti dalam permainan. Kreatif, aman, sentiasa siang.

Panduan langkah demi langkah dan sumber: [github.com/anontzi/brainblox-minecraft](https://github.com/anontzi/brainblox-minecraft)
