# Limits and safety

<p class="sub">Not audited yet. Keep at most 1 SOL in a vault for now.</p>

## The 1 SOL limit

- One order takes at most **1 SOL** out of a vault, amount and fee together.
- A close takes at most **1 SOL plus the vault's own rent**; a vault holding more is emptied with send orders first.
- The program refuses anything bigger (error 17, TooBig).

The limit does not stop anyone from sending more SOL to a vault, and a bug could get around it. So the advice matters on its own: **keep at most 1 SOL in a vault**, and only what you can afford to lose.

## What whoever sends your order can and can't do

| Can't | Can |
|---|---|
| change the amount, destination or fee | choose not to send it, and then anyone else can |
| run it twice | earn the fee you wrote in the order |
| use it on another vault or network | |
| sign orders for your vault with another key | |

## What the tests cover

23 tests run against the real program: a changed amount, destination or fee, a destination account other than the one signed, replays, expired orders, orders for another vault, program or network, signatures from another key, an unknown kind, taking more than the vault holds or its rent, the 1 SOL limit, replacing a vault's key, SOL sent before the vault existed, closing a vault, and old orders after a vault is closed and opened again. An end-to-end run on devnet and Edgenet covers making a vault, sending, the board and executing from the page.

Not covered yet: fuzzing and formal checks of the order rules.

## Keys

Your ML-DSA secret key never leaves the device that signs; the program only sees public keys and signatures. There is no recovery: keep your 24 words.

Found a problem? Open an issue without the details and ask for a private way to send them, or reach [@brainbloxsol](https://x.com/brainbloxsol).
