# PIN

<p class="sub">Your key is locked on each device with a 6-digit PIN. Coming back needs only the PIN.</p>

## How it is kept

The key's seed is stored only encrypted: AES-GCM under a key derived from your PIN with PBKDF2-SHA256 (310,000 rounds, random salt). Your 24 words are the backup for a new device or a forgotten PIN.

## When it asks

- **Signing in** on this device.
- **Every DeFi signature**, even while signed in: today that is signing a swap order, in the game and on the bunker page.
- Syncing XP does **not** ask.

<Fig src="/img/pin-sign.webp" caption="Signing a swap order asks for your PIN again." />

## Wrong PINs

A wrong PIN signs nothing. After 5 wrong PINs there is a wait that doubles with each further miss. Forgot it? Sign in with your 24 words and pick a new PIN.

Each place you use (the browser, the terminal version, the bunker app) has its own PIN. They can be the same or different: the key comes from the 24 words, not the PIN.
