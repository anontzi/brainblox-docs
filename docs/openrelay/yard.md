# Open relay yard and page

<p class="sub">Post your signed order in a public yard on Solana Edgenet. Anyone can execute it from the open relay page with their own wallet and earn its fee. Nobody executes it within 120 seconds? The official relayer does.</p>

## The yard

A signed order is posted as a memo on Solana Edgenet: `brainblox openrelay devnet | ` (or `mainnet`) followed by base64 of the order and its signature. It is a native ML-DSA transaction (SIMD-0759) signed and paid with **your own ML-DSA key**: no Ed25519 wallet, no server of ours. Every post lists the yard account `sha256("brainblox open relay yard v1")`, so one query finds every order.

A post is about 7.4 KB, under Edgenet's 8,192-byte limit, and uses about 1.2 million compute units, because the memo program checks every byte.

::: info Why Edgenet
Today only Edgenet accepts transactions signed and paid by an ML-DSA key. Your order is still signed offline, and the funds move where your vault lives: on mainnet (devnet if you picked it to try with test SOL). When native ML-DSA reaches mainnet (targeted Feb 2027), the yard can move there too.
:::

## The page

The open relay page lists the yard's orders and executes them with any Wallet Standard wallet that signs v1 transactions Backpack and Jupiter Wallet sign v1 transactions, so with either installed the page shows **Connect Backpack** or **Connect Jupiter Wallet** right away. Phantom and MetaMask only sign legacy and v0 so far, and a vault order needs v1 (about 2.7 KB, over v0's 1,232 bytes), so the page shows them greyed out as "can't sign v1 yet". Without a v1 wallet, orders still run: the official relayer executes any order nobody takes within 120 seconds, and anyone can run their own relayer from the repo.

<Fig src="/img/openrelay-page.webp" caption="The open relay page: biggest orders first, a warning on any vault holding more than 1 SOL." />

- Orders not executed yet come first, **biggest first**. Executed orders stay listed under **Executed**; expired ones come last.
- Status: **Ready**, **Waiting for an earlier order**, **Executed**, **Expired**.
- **Execute** simulates the order first, so an order that would fail asks nothing of your wallet. Then your wallet signs, you pay Solana's fee, and the program pays you the order's fee.
- If two people execute the same order, the first one in gets the fee; the other is refused, usually by the check before anything is sent.

<Fig src="/img/openrelay-executed.webp" caption="Tested on devnet: an order from the real Edgenet yard, executed from the page and marked Executed." />

## Official relayer or open relay?

| | Official relayer | Open relay |
|---|---|---|
| Who sends it | our relayer, automatically | anyone, by hand |
| Speed | seconds | whenever someone executes it |
| How the order travels | straight to the relayer | a public yard on Edgenet |
| If our server is down | doesn't run | still runs |
| Can it hold your order back | yes, by not sending it | no, anyone can send it |

The same order can go both ways; the first one in runs and the other is refused.

::: warning Public before it runs
Orders in the yard are public before they run. That is what lets anyone execute them; it is not private. Edgenet can be reset: orders still waiting then have to be posted again, and every order expires anyway.
:::
