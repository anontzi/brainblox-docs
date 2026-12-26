# Missions and XP

<p class="sub">Missions loop one after another. Every finished mission is an XP record signed with your ML-DSA key, so XP keeps counting offline.</p>

## Missions

| Mission | What you do |
|---|---|
| Find chunk | Find a chunk by its sha256 |
| Bug hunt | Shoot 8 glitches, +20 XP |
| Fix the brain | Repair the red blocks there (R to start, E to fix, X to quit) |
| Byte hunt | Find a block with a given value |
| Train | Rate the AI's answers or write a better one |
| Fly | Fly around the world |

Every glitch you shoot down is +1 XP on top. Teach Q404 examples are 5 XP each.

## Sync

**Sync** sends a summary of your XP to Solana Edgenet in one ML-DSA-signed transaction. Your XP stays signed in the browser until you press Sync.

**Claim test SOL** asks the Edgenet faucet for gas; if you have none, Sync asks the faucet first.

::: info Edgenet reset
If Edgenet was reset and your last sync is gone, the game notices when it is online and counts every record as not synced again, so one Sync puts the XP back.
:::

XP is self-reported and signed by each player's key.
