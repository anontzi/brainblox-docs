# Pruebas on-chain

<p class="sub">Todo lo que hay detrás de Brainblox y que puedes comprobar tú mismo en Solana.</p>

## Modelos

| Modelo | Red | Prueba |
|---|---|---|
| Q404 Spark | mainnet | 28.928 piezas de 723 bytes, sha256 `cbf89622…1b3be65c8`, [transacción del manifest](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq); todos los ids en `q404-spark-txs.json` |
| Brainblox Q404-0.1 | mainnet | 5.218 transacciones memo que empiezan por "brainblox Q404-0.1"; [tx del manifest](https://solscan.io/tx/5fhYw9P9RtoXuUikowMg3hkkqe9G8AkadSYB4UYLjoiJokJoxzBPhj4wkYAsrsa2it9ry7AKUKSpGbFbvbwJCYU2) firmada con nuestra clave ML-DSA-44; cada id en `q404-txs.json` |
| Core, Qwen3.5-0.8B Q4_K_M | Edgenet | 130.010 piezas de 4.096 bytes, sha256 `bd258782…121dc517`, [primera transacción](https://explorer.solana.com/tx/599e364f3651f0838c143c204d72926e9f9d2d6288bd4ea2d6fd48e6ef76042f?cluster=custom&customUrl=https%3A%2F%2Fedgenet.solana.com); cada id en `txs.json` |
| Lite, SmolLM2-135M | Edgenet | 25.746 piezas, [primera pieza](https://explorer.solana.com/tx/a1e5a951fdf89263d9b96ff078c6ad9af411fdb20b49107fb408ac3f814185f6?cluster=edgenet); cada id en `txs-lite.json` |
| Core en devnet | devnet | Las 380.370 piezas están subidas; cada una se rechaza on-chain si su firma ML-DSA-44 no es válida |

En Edgenet la propia red verifica la firma ML-DSA-44 de cada pieza (SIMD-0759). En devnet, que aún no acepta pagadores ML-DSA, la verifica nuestro programa.

## Programas

| Programa | Red | Dirección |
|---|---|---|
| Brainblox PQ (piezas de modelo) | devnet | [`9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL`](https://explorer.solana.com/address/9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL?cluster=devnet) |
| Brainblox open relay (vaults) | devnet | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet) |

Ambos publican un IDL de Codama y un security.txt con el programa Program Metadata, para que los exploradores muestren sus instrucciones en palabras claras.

## Actividad de los jugadores

Las sincronizaciones de XP, los vínculos de wallets de recompensas, los ejemplos de Teach Q404 y los orders de open relay son memos firmados con ML-DSA en Edgenet, cada uno en su propia cuenta de board. Una copia de los boards de XP, vínculos y Teach se guarda en `archive/board.jsonl` del repo del juego, actualizada cada 3 horas.

::: info Redes de prueba
Edgenet y devnet pueden reiniciarse. Cuando Edgenet se reinició el 2026-12-23, los modelos se volvieron a subir con la misma clave ML-DSA-44.
:::
