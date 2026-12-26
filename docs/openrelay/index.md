# How open relay works

<p class="sub">A vault only your ML-DSA key can move, and orders anyone can send. No server you have to trust. Live on Solana mainnet: open <a href="https://brainblox.world/bunker">brainblox.world/bunker</a> and press Vault (<a href="/bunker/vault">step-by-step guide</a>). Pick Devnet in the Network menu to try it with test SOL.</p>

<span class="pill live">Live on mainnet</span> <span class="pill devnet">Devnet for testing</span>

<Fig src="/img/openrelay-flow.webp" caption="The whole flow: make a vault once, sign every order offline, send it any way, and the program checks everything." />

## In short

- **Your vault answers to one key**: your ML-DSA-44 key, locked in when the vault is made. Nobody else can move your funds: not us, not a relayer, not whoever sends your transaction.
- **You sign orders offline.** An order says how much to send, where, the fee for whoever sends it, its order number and when it expires.
- **Anyone can send it.** Our relayer for a fast landing, or the open relay yard, where anyone can execute it with their wallet and earn its fee.
- **The program checks everything** before any SOL moves, and refuses an order that was changed, used before, expired, or made for another vault, program or network.

## Why

A signed order still needs someone to put it on chain and pay Solana's Ed25519 transaction fee. Most setups solve that with one company server. With open relay:

- no server you have to trust: if ours goes down, anyone can still send your order
- nobody can block your order, because anyone can execute it
- relayers can't cheat: one changed byte breaks the signature
- executors earn a small fee for doing it

Solana's native ML-DSA signatures (SIMD-0759) are live on Edgenet and expected on mainnet in Feb 2027. Until then, this is how an ML-DSA key moves funds on devnet and mainnet.

## Status

| | |
|---|---|
| Program on devnet | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet), IDL and security.txt published |
| SDK, relayer, yard, open relay page | Done, tested end to end on devnet and Edgenet |
| Tests | 23, every cheat refused |
| UI in the bunker page | Live on mainnet and devnet ([guide](/bunker/vault)); in the game next |
| Mainnet | Live, verified program [`3Uf6QVa2…`](https://solscan.io/account/3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743): every order burns 69 $BBLX and pays its executor 0.001 SOL plus 0.1% |
| Audit | Not audited: one order takes at most 1 SOL or 100 USDC |

Source: [github.com/anontzi/brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay)
