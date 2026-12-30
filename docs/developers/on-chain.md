# On-chain proofs

<p class="sub">Everything behind Brainblox that you can check yourself on Solana.</p>

## Models

| Model | Network | Proof |
|---|---|---|
| Q404 Spark | mainnet | 28,928 pieces of 723 bytes, sha256 `cbf89622…1b3be65c8`, [manifest tx](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq); every id in `q404-spark-txs.json` |
| Brainblox Q404-0.1 | mainnet | 5,218 memo transactions starting with "brainblox Q404-0.1"; [manifest tx](https://solscan.io/tx/5fhYw9P9RtoXuUikowMg3hkkqe9G8AkadSYB4UYLjoiJokJoxzBPhj4wkYAsrsa2it9ry7AKUKSpGbFbvbwJCYU2) signed with our ML-DSA-44 key; every id in `q404-txs.json` |
| Core, Qwen3.5-0.8B Q4_K_M | Edgenet | 130,010 pieces of 4,096 bytes, sha256 `bd258782…121dc517`, [first transaction](https://explorer.solana.com/tx/599e364f3651f0838c143c204d72926e9f9d2d6288bd4ea2d6fd48e6ef76042f?cluster=custom&customUrl=https%3A%2F%2Fedgenet.solana.com); every id in `txs.json` |
| Lite, SmolLM2-135M | Edgenet | 25,746 pieces, [first piece](https://explorer.solana.com/tx/a1e5a951fdf89263d9b96ff078c6ad9af411fdb20b49107fb408ac3f814185f6?cluster=edgenet); every id in `txs-lite.json` |
| Core on devnet | devnet | all 380,370 pieces of 1,400 bytes are up, each refused on chain unless its ML-DSA-44 signature verifies |

On Edgenet the network itself checks each piece's ML-DSA-44 signature (SIMD-0759). On devnet, which does not accept ML-DSA fee payers yet, our program checks it.

## Programs

| Program | Network | Address |
|---|---|---|
| Brainblox PQ (model pieces) | devnet | [`9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL`](https://explorer.solana.com/address/9vKvdtRyiFhMDwqxPxv3hQu34MSnxrfPk2pGGuDaB8VL?cluster=devnet) |
| Brainblox open relay (vaults) | devnet | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet) |

Both publish a Codama IDL and a security.txt with the Program Metadata program, so explorers show their instructions in plain words.

## Player activity

XP syncs, rewards-wallet bindings, Teach Q404 examples and open relay orders are ML-DSA-signed memos on Edgenet, each on its own board account. A copy of the XP, bindings and Teach boards is kept in the game repo's `archive/board.jsonl`, updated every 3 hours.

::: info Test networks
Edgenet and devnet can be reset. When Edgenet was reset on 2026-12-23, the models were uploaded again with the same ML-DSA-44 key.
:::
