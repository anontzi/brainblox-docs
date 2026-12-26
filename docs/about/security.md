# Security

<p class="sub">What protects your key and your funds, and what does not exist yet.</p>

## Your key

- Your ML-DSA-44 key is made in your browser and never leaves it. Nothing is saved to a server.
- On each device it is stored only encrypted with your PIN (AES-GCM, PBKDF2-SHA256, 310,000 rounds). See [PIN](../key/pin).
- Your 24 words are the only backup. They are not a Solana wallet phrase: never put them into a wallet.

## Swaps

Neither the game nor the swap relayer ever holds your coins. Orders are signed offline with your PIN and every field is shown before you sign.

## Open relay

- **Not audited.** One order takes at most 1 SOL; keep at most 1 SOL in a vault. See [Limits and safety](../openrelay/limits).
- Only your ML-DSA key can move a vault; whoever sends an order cannot change it.

## Test networks

Edgenet and devnet are Solana test networks and can be reset. Q404-0.1 is on mainnet.

## Report a problem

Open an issue without the details and ask for a private way to send them, or reach [@brainbloxsol](https://x.com/brainbloxsol) on X. Each program also publishes a security.txt.
