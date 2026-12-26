# Vaults

<p class="sub">One user, one vault: an account owned by the program that answers only to your ML-DSA-44 key.</p>

## The address

A vault is a PDA of the program: `["vault", sha256(your ML-DSA-44 public key)]`. One key has exactly one vault address, and it is known offline, before anything is on chain.

## Make a vault

<div class="steps">

### Send SOL to the address
From any wallet, or straight from an exchange. About **0.053 SOL** of it becomes the vault's rent deposit at today's rate; you get it back when you close the vault. SOL sent before the vault exists is kept.

### Activate
One v1 transaction: three `GrowVault` steps (Solana lets a program grow an account by 10,240 bytes per instruction, and a prepared key is 20,544 bytes) and `LockVault`, which locks your public key in forever. Anyone can pay for it; if the address already holds the rent, the payer only pays the transaction fee. Our relayer does this for you.

### Use it
From then on every order is signed with your ML-DSA key only.

</div>

## Close a vault

A close order sends everything the vault holds, its rent included, to an address you choose, minus the fee for whoever sends it. A 16-byte record stays behind with the next order number, so if the same key opens the vault again, orders signed before the close can never run. A close takes at most 1 SOL plus the vault's rent; send some out first if it holds more.

## Fees and the $BBLX burn

| | Devnet | Mainnet |
|---|---|---|
| Fee to the executor | 0.00001 SOL | 0.001 SOL plus 0.1% of what the order sends |
| Burned per order | nothing | 69 $BBLX from your vault |
| Order format | version 1 | version 2 |

The whole fee goes to whoever executes the order; Brainblox takes nothing. On mainnet your vault also holds $BBLX for the burns: right after you activate, send at least **690 $BBLX** to your vault's $BBLX address (enough for 10 orders). The bunker warns you when 3 orders or fewer are left, and Send waits until you top up. A close burns 69 and sends the rest of your $BBLX back with the SOL.

A vault holding more than one order may take (1 SOL) closes in one go too: the bunker signs send orders for the rest first, then the close, all with one PIN, and they run in order.

::: danger Keep your 24 words
There is no recovery. If the key is lost, so is what the vault holds.
:::
