# On-chain доказательства

<p class="sub">Всё, что стоит за Brainblox и что вы можете проверить сами в Solana.</p>

## Модели

| Модель | Сеть | Доказательство |
|---|---|---|
| Q404 Spark | mainnet | 28 928 частей по 723 байта, sha256 `cbf89622…1b3be65c8`, [транзакция манифеста](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq); все id в `q404-spark-txs.json` |
| Brainblox Q404-0.1 | mainnet | 5 218 memo-транзакций, начинающихся с "brainblox Q404-0.1"; [tx manifest](https://solscan.io/tx/5fhYw9P9RtoXuUikowMg3hkkqe9G8AkadSYB4UYLjoiJokJoxzBPhj4wkYAsrsa2it9ry7AKUKSpGbFbvbwJCYU2), подписанная нашим ключом ML-DSA-44; все id в `q404-txs.json` |
| Core, Qwen3.5-0.8B Q4_K_M | Edgenet | 130 010 частей по 4 096 байт, sha256 `bd258782…121dc517`, [первая транзакция](https://explorer.solana.com/tx/599e364f3651f0838c143c204d72926e9f9d2d6288bd4ea2d6fd48e6ef76042f?cluster=custom&customUrl=https%3A%2F%2Fedgenet.solana.com); все id в `txs.json` |
| Lite, SmolLM2-135M | Edgenet | 25 746 частей, [первая часть](https://explorer.solana.com/tx/a1e5a951fdf89263d9b96ff078c6ad9af411fdb20b49107fb408ac3f814185f6?cluster=edgenet); все id в `txs-lite.json` |
| Core в devnet | devnet | Все 380 370 частей загружены; каждая отклоняется on-chain, если подпись ML-DSA-44 неверна |

В Edgenet сеть сама проверяет подпись ML-DSA-44 каждой части (SIMD-0759). В devnet, который пока не принимает плательщиков ML-DSA, это делает наша программа.

## Программы

| Программа | Сеть | Адрес |
|---|---|---|
| Brainblox PQ (части моделей) | devnet | [`9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL`](https://explorer.solana.com/address/9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL?cluster=devnet) |
| Brainblox open relay (vaults) | devnet | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet) |

Обе публикуют Codama IDL и security.txt через программу Program Metadata, чтобы обозреватели показывали их инструкции понятными словами.

## Активность игроков

Синхронизации XP, привязки wallet для наград, примеры Teach Q404 и order open relay — это memo с подписью ML-DSA в Edgenet, каждый на своём аккаунте board. Копия board XP, привязок и Teach хранится в `archive/board.jsonl` репозитория игры и обновляется каждые 3 часа.

::: info Тестовые сети
Edgenet и devnet могут сбросить. Когда Edgenet сбросили 2026-12-23, модели загрузили заново тем же ключом ML-DSA-44.
:::
