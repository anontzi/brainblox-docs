# Bukti on-chain

<p class="sub">Semua yang ada di sebalik Brainblox yang boleh anda semak sendiri di Solana.</p>

## Model

| Model | Rangkaian | Bukti |
|---|---|---|
| Q404 Spark | mainnet | 28,928 kepingan 723 bait, sha256 `cbf89622…1b3be65c8`, [transaksi manifest](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq); semua id dalam `q404-spark-txs.json` |
| Brainblox Q404-0.1 | mainnet | 5,218 transaksi memo yang bermula dengan "brainblox Q404-0.1"; [tx manifest](https://solscan.io/tx/5fhYw9P9RtoXuUikowMg3hkkqe9G8AkadSYB4UYLjoiJokJoxzBPhj4wkYAsrsa2it9ry7AKUKSpGbFbvbwJCYU2) ditandatangani dengan kunci ML-DSA-44 kami; setiap id dalam `q404-txs.json` |
| Core, Qwen3.5-0.8B Q4_K_M | Edgenet | 130,010 kepingan 4,096 bait, sha256 `bd258782…121dc517`, [transaksi pertama](https://explorer.solana.com/tx/599e364f3651f0838c143c204d72926e9f9d2d6288bd4ea2d6fd48e6ef76042f?cluster=custom&customUrl=https%3A%2F%2Fedgenet.solana.com); setiap id dalam `txs.json` |
| Lite, SmolLM2-135M | Edgenet | 25,746 kepingan, [kepingan pertama](https://explorer.solana.com/tx/a1e5a951fdf89263d9b96ff078c6ad9af411fdb20b49107fb408ac3f814185f6?cluster=edgenet); setiap id dalam `txs-lite.json` |
| Core di devnet | devnet | Kesemua 380,370 kepingan telah dimuat naik; setiap satu ditolak on-chain jika tandatangan ML-DSA-44nya tidak sah |

Di Edgenet, rangkaian itu sendiri menyemak tandatangan ML-DSA-44 setiap kepingan (SIMD-0759). Di devnet, yang belum menerima pembayar fee ML-DSA, program kami yang menyemaknya.

## Program

| Program | Rangkaian | Alamat |
|---|---|---|
| Brainblox PQ (kepingan model) | devnet | [`9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL`](https://explorer.solana.com/address/9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL?cluster=devnet) |
| Brainblox open relay (vaults) | devnet | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet) |

Kedua-duanya menerbitkan IDL Codama dan security.txt dengan program Program Metadata, supaya explorer menunjukkan arahannya dalam perkataan mudah.

## Aktiviti pemain

Penyegerakan XP, ikatan wallet ganjaran, contoh Teach Q404 dan order open relay ialah memo bertandatangan ML-DSA di Edgenet, masing-masing di akaun board sendiri. Salinan board XP, ikatan dan Teach disimpan dalam `archive/board.jsonl` repo permainan, dikemas kini setiap 3 jam.

::: info Rangkaian ujian
Edgenet dan devnet boleh ditetapkan semula. Apabila Edgenet ditetapkan semula pada 2026-12-23, model dimuat naik semula dengan kunci ML-DSA-44 yang sama.
:::
