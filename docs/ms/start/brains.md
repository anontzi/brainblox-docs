# Tiga otak

<p class="sub">Tiga model AI, semuanya di Solana. Anda memilih satu apabila bermain dalam pelayar; dunia dibina daripada bait-baitnya.</p>

<Fig src="/img/models-section.webp" caption="Tiga otak di brainblox.world: Q404 di mainnet, Lite dan Core di Edgenet, Core juga di devnet." />

## Brainblox Q404-0.1 <span class="pill live">mainnet</span>

Model kami sendiri, dilatih hanya untuk membaca permintaan swap. Ia menukar ayat bebas seperti `turn half a sol into usdc pls` kepada arahan seperti `swap 0.5 SOL to USDC`, dan mengenal pasti tujuan mesej: swap, bantuan, tunjuk order, kosongkan, semak, senarai token, atau perkara lain.

| | |
|---|---|
| Fail | `q404.bin`, 3.77 MB |
| Parameter | 3,622,255 (int8 dengan satu skala setiap baris) |
| Berjalan dalam | `q404.js`, JavaScript biasa, kira-kira 10 ms setiap mesej, di peranti anda |
| Ketepatan | 96.4% daripada 2,000 mesej ujian yang diasingkan betul sepenuhnya |
| On-chain | Solana mainnet, 5,218 transaksi memo, manifest ditandatangani dengan ML-DSA-44 |
| Lesen | Apache-2.0, kekalkan fail NOTICE dan kredit |

Model ini hanya mencadangkan: apa yang dibacanya melalui parser ketat yang sama seperti arahan yang ditaip, dan tiada apa ditandatangani sehingga anda menandatanganinya. Dalam permainan, dunianya kira-kira satu pertiga saiz yang lain, dan setiap blok dipautkan ke transaksi mainnetnya di Solscan.

## Lite: SmolLM2-135M <span class="pill">Edgenet</span>

105.5 MB dalam 25,746 kepingan. Cepat dimuatkan dan perlukan sedikit memori; jawapan sembang pendek, dalam bahasa Inggeris. Pilihan terbaik dalam pelayar dan telefon. Ia juga ialah [peta Minecraft](../developers/minecraft).

## Core: Qwen3.5-0.8B <span class="pill">Edgenet</span> <span class="pill devnet">devnet</span>

533 MB dalam 130,010 kepingan di Edgenet. AI yang lebih pintar, tetapi perlukan kira-kira 1 GB memori, jadi di telefon ia mungkin perlahan atau menutup tab. Versi terminal sentiasa menggunakan model ini. Ia juga sedang dimuat naik ke devnet, di mana program kami sendiri menyemak tandatangan ML-DSA-44 setiap kepingan secara on-chain.

## Swap dengan bercakap

Dalam Lite dan Core, Q404 membaca setiap mesej dahulu, di peranti anda. Order swap pergi ke pembantu order dan seluruh aliran swap; yang lain pergi ke model bahasa. Lihat [Sembang dengan AI](../play/chat).
