# Leaving Vault v1 (terminal)

<p class="sub">Vault v1 is being retired. The web app is moving to Vault v3, and after that v1 has no web page. Your funds stay yours: take them out from the terminal whenever you like.</p>

## What you need

- Your 24 words from Vault v1.
- A Solana wallet address that should receive everything.
- [Node.js](https://nodejs.org) 20 or newer and git.

## Run it

```sh
git clone https://github.com/anontzi/brainblox-openrelay.git
cd brainblox-openrelay
npm install
node tools/exit-v1.mjs
```

The script asks for your 24 words (hidden while you type), then the receiving address. It shows what the vault holds and what will happen. Nothing is sent until you type `YES`.

## What happens

- The close order is signed on your computer with your ML-DSA-44 key. Your words and private key are never sent anywhere; only your public key and the signed orders go to the relayer.
- SOL (the rent deposit included), USDC and $BBLX go to your address.
- Each order pays the relayer 0.001 SOL plus 0.1% of the SOL it moves, and burns 69 $BBLX.
- A vault with more than about 1 SOL takes several orders. The script signs and sends them one after another, so keep enough $BBLX for 69 per order.

## Good to know

- With fewer than 69 $BBLX in the vault, nothing is burned and that $BBLX stays behind. The script warns you before you confirm.
- Tokens other than SOL, USDC and $BBLX that someone sent to the vault address are not moved.
- The program is final: nobody, the team included, can change it. If our relayer is down, run [your own](./run-relayer) and add `--relayer http://localhost:8787/mainnet`.
- Never type your 24 words into a website, a chat or a message to anyone, including us.

[exit-v1.mjs](https://github.com/anontzi/brainblox-openrelay/blob/main/tools/exit-v1.mjs) · [github.com/anontzi/brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay)
