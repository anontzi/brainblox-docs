# Bounty

<p class="sub">10 SOL on Solana mainnet for whoever moves it out of the vault without our ML-DSA-44 signature. Open now, no end date.</p>

## The challenge

Every BloxVault v2 order needs two signatures: the owner wallet's (Ed25519) and an ML-DSA-44 key's. For the bounty we funded a vault and **published the owner wallet's private key**, so anyone can sign anything with it. The ML-DSA-44 key stays with us. If you move SOL out of the vault without that signature, the SOL is yours. The question it answers: is a leaked or broken wallet key enough to take the funds? It should not be.

| | |
|---|---|
| Program | [`B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK`](https://solscan.io/account/B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK) |
| Vault | [`481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C`](https://solscan.io/account/481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C) |
| Owner wallet (public key) | `WcRXhMLwqH4tmvGCPmtzHXVVU2YyFmVdqySaiLimehY` |
| Prize | 10 SOL, and it keeps growing over time while nobody has taken it |

## TAO vault

A second bounty vault, for TAO, runs on the same program: [`3YeJhEvd…5ZDTD`](https://solscan.io/account/3YeJhEvdknfY1fhVaQNQTAjmvs94EfvPGDmgxsT5ZDTD). Its owner wallet key is published too, on the [bounty page](https://brainblox.world/bounty).

## Final, and checkable

The program's upgrade authority is revoked, so nobody, us included, can change it. Check it yourself with `node sdk/immutable.mjs B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK`, which reads it from the chain and fails while someone can still replace the program. The build is verified against the public source.

## Rules

- Any way that works on chain counts, as long as it uses only the program, Solana and the published wallet key. Getting our ML-DSA-44 key off our machines does not count.
- The first transaction that moves SOL out of the bounty vault without our ML-DSA-44 signature wins what it took.
- Please tell us how you did it afterwards, in an issue on the repo, so the fix ships for everyone.
- Bugs that do not move funds but break something are welcome as issues too.

## What is proven, and what is not

The vault's rules are modelled in Lean 4 with 8 theorems, and 70 tests cover the real code. The Lean file proves a model of the rules, not the Rust program or the signature maths. The program has not been audited by a third party.

## Try it

Use the [bounty page](https://brainblox.world/bounty): import the published wallet key, add an ML-DSA-44 key of your own and try to move the money. Simulating is free; sending goes on chain, paid by your own wallet or, for 0.0001 SOL, by the Brainblox relayer. The code, order format and tests are on [GitHub](https://github.com/anontzi/bloxvault-bounty).
