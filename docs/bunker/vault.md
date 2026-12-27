# Vault on mainnet

<p class="sub">Your BloxVault on Solana mainnet, step by step: make it, fill it, send, swap and close. Every order is signed offline with your ML-DSA-44 key, and only that key can move the vault.</p>

## Before you start

- Open [brainblox.world/bunker](https://brainblox.world/bunker) and sign in with your PIN. It is the same ML-DSA-44 key as the game: one key, one vault.
- Press **Vault** at the top right. The **Network** menu next to it says **Mainnet**. Pick Devnet there to try everything with test SOL first.
- Have a wallet with some SOL and at least 690 $BBLX.

## Make your vault

<div class="steps">

### Send SOL to your vault address
The Vault shows your vault address and a QR code. Send at least **0.069 SOL** to it from any wallet. About **0.053 SOL** of that becomes the vault's rent deposit (see [why rent](#why-a-rent-deposit)); you get it back when you close the vault.

<Fig src="/img/vault-make.webp" caption="Your vault address and how much to send." />

### Activate
Once the address holds enough, press **Activate my vault**. This locks your ML-DSA public key into the vault, forever. Our relayer pays the transaction fee, so you need nothing else.

<Fig src="/img/vault-activate.webp" caption="Ready to activate." />

### Add $BBLX for the burns
Send at least **690 $BBLX** to the **same vault address** (your wallet puts it in the vault's own $BBLX account by itself). Every order burns 69 $BBLX, so 690 is enough for 10 orders. The Vault warns you when 3 orders or fewer are left, and Send waits until you top up.

<Fig src="/img/vault-open.webp" caption="An open vault: SOL you can use, USDC and $BBLX." />

</div>

SOL, USDC and $BBLX all go to the same vault address. Send from a wallet: some exchanges do not send to program addresses.

## Swap

<div class="steps">

### Pick what goes in and what comes out
Press **Swap**. Choose SOL or USDC and the amount, then the token you want and where it goes. SOL ⇄ USDC can go into your vault or to any address; SOL or USDC to any other token goes straight to an address.

### Get the price
**Get the price** asks Jupiter. The slippage is set for you, at most 3%. The order holds the least you get: if the price moves past it, the swap does not run and nothing leaves your vault. If Jupiter has no route from USDC to the token you picked (USDC to $BBLX, which trades only against SOL), the bunker says so: swap USDC → SOL first, then SOL → that token.

<Fig src="/img/vault-swap-price.webp" caption="Jupiter's price, the minimum you get and the fee." />

### Go offline and sign with your PIN
Turn your internet off (Wi-Fi off or airplane mode) and sign. Your key never touches the network.

<Fig src="/img/vault-swap-pin.webp" caption="Signing offline." />

### Back online: post it to the yard
Turn the internet back on and press **Post to the yard**. The order goes to the open relay yard on Solana Edgenet, signed with the same key. Anyone can execute it on the [open relay page](https://brainblox.world/openrelay) and earn its fee; if nobody does within 120 seconds, our relayer does. A swap order expires 10 minutes after you sign it. If Edgenet is busy, the bunker tries again by itself a few times; if it still cannot post, press **Post to the yard** again in a moment. Your order stays signed, and posting it twice is harmless.

<Fig src="/img/vault-yard.webp" caption="In the yard: anyone can execute it now." />

</div>

<Fig src="/img/vault-swapped.webp" caption="Done: the USDC is in the vault." />

## Send

**Send**, then SOL or USDC, an address and an amount. Sign offline with your PIN, then post it to the yard, the same as a swap. A send or close order expires one hour after you sign it, and nobody can change its address, amount or fee.

<Fig src="/img/vault-send-usdc.webp" caption="Sending USDC to an address." />

## Close

**Close vault** sends everything back to the address you pick: all the SOL, the rent deposit included, all the USDC, and the rest of your $BBLX after the last 69 are burned. A close takes at most 1 SOL plus the rent; if the vault holds more, the bunker signs send orders for the rest first, then the close, all with one PIN, and they run in order.

<Fig src="/img/vault-close.webp" caption="Close: pick where everything goes." />

The same key can open the vault again later: send SOL to the same address and activate. Orders signed before the close can never run.

## Fees

The whole fee goes to whoever executes the order. Brainblox takes nothing. The executor also pays Solana's transaction fee.

| Order | Fee to the executor | Burned |
|---|---|---|
| Send SOL | 0.001 SOL + 0.1% of the SOL sent | 69 $BBLX |
| Send USDC | 0.001 SOL + 0.1% of the USDC sent, paid in USDC | 69 $BBLX |
| Swap SOL → USDC or any token | 0.001 SOL + 0.1% of the SOL swapped | 69 $BBLX |
| Swap USDC → SOL | 0.001 SOL + 0.1% of the least SOL you get | 69 $BBLX |
| Swap USDC → any other token | 0.001 SOL + 0.1% of the USDC swapped, paid in USDC | 69 $BBLX |
| Close | 0.001 SOL + 0.1% of the SOL that leaves, not counting the rent | 69 $BBLX |

When the address you send to has no account for that token yet, the executor makes one and the fee covers it: about **0.00075 SOL** more. The bunker shows every fee before you sign.

Example: swapping 0.1 SOL to USDC into your vault costs 0.0011 SOL and burns 69 $BBLX.

## Why a rent deposit

Solana only keeps an account while it holds a minimum balance for its size, called rent. A vault keeps your ML-DSA-44 public key on chain (about 20 KB), so its minimum is about **0.053 SOL** at today's rate. That SOL stays in the vault as a deposit, not a fee: you cannot spend it while the vault is open, and the close sends it back to you with everything else.

## Limits

| | |
|---|---|
| One order | at most 1 SOL or 100 USDC, fee included |
| A close | at most 1 SOL plus the rent (bigger vaults close in several orders, one PIN) |
| Slippage | set from Jupiter's price, at most 3% |
| Swap order | expires 10 minutes after signing |
| Send or close order | expires one hour after signing |
| Into the vault | SOL, USDC and $BBLX only; other tokens go straight to an address |

::: warning Not audited
The program is a verified build on Solana mainnet ([`3Uf6QVa2…`](https://solscan.io/account/3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743)) but not audited yet. Keep amounts small. It is also final: its upgrade authority was [revoked](https://solscan.io/tx/5KesMnJJwJv5CbUb6wSENCy1ZKR4gCn3E9Qc5Z4trvU7qGyTJ65qtqCuFRkkXU9pe8CV4VoqPPnaM18dSRd4af6u), so nobody, the team included, can change it.
:::

::: danger Keep your 24 words
There is no recovery. If the key is lost, so is what the vault holds.
:::

More on how it works: [Vaults](../openrelay/vaults), [Orders](../openrelay/orders), [Open relay yard and page](../openrelay/yard).
