# Rewards

<p class="sub">Bind the Solana wallet that holds your $BBLX to your ML-DSA key. Snapshots of what you hold run every 4 hours, at random moments.</p>

::: warning A test
XP is self-reported, the rules may change, and nothing is promised. The first payout comes after the final rules are announced on X.
:::

## Bind a wallet

In the bunker (the **Rewards wallet** tab on the bunker page and app, or the button in the game's Rewards terminal) paste the public address of the Solana wallet that holds your $BBLX and tick "I understand this is for good". There is no wallet connection and nothing to sign in the wallet: the binding is one memo signed with your ML-DSA key on Solana Edgenet. See [Rewards wallet](../bunker/rewards-wallet).

The first binding of a key counts, and a wallet belongs to the first key that bound it.

## How rewards are counted

- One snapshot of the $BBLX held by every bound wallet is taken at a random moment in every 4 hours, and committed to the game repo for anyone to check.
- When the pool is filled, it is split over everything since the last fill: **score = √(XP synced since the last fill) × √(average $BBLX held over those snapshots)**. Playing and holding are both needed.
- Each reward is rounded down to whole lamports, so a fill never pays out more than the pool. That rule is [proved in Lean](../developers/lean).
- Selling stops what comes next but keeps what was earned. Nothing expires.
- Rewards go straight to the bound wallet; there is nothing to claim.
