# Assistant

<p class="sub">A chat for swap orders. Say it in your own words; Brainblox Q404-0.1 reads it on your device, with the internet off.</p>

## How it reads you

Type an order like `swap 0.2 SOL to USDC` or `swap 50 USDC to ETH on Base`, or free wording like `turn half a sol into usdc`. Q404 also knows when a message asks for help, the order, a reset or the token list. Typed commands work too, and `help` lists them all: `swap`, `refund`, `recipient`, `amount`, `flip`, `show`, `clear`, `tokens`.

Q404 only suggests: its reading goes through the same strict parser as a typed command, and the assistant shows "I read that as: …" and asks for whatever is missing (the recipient and the refund address).

## The whole swap in the chat

<div class="steps">

### Order ready
Once the order is complete, the chat shows **Sign with ML-DSA**.

<Fig src="/img/chat-1-ready.webp" caption="Order ready in the chat." />

### Sign offline
Sign with your PIN while the internet is off.

<Fig src="/img/chat-2-signed.webp" caption="Signed with ML-DSA." />

### Sync and deposit
Turn the internet on: the order is synced as a memo on Solana Edgenet and you get a deposit address with a QR code.

<Fig src="/img/chat-3-deposit.webp" caption="Deposit address with a QR code." />

### Go offline again
Once the deposit is seen, the chat asks you to turn the internet off while 1Click delivers.

<Fig src="/img/chat-4-seen.webp" caption="Deposit seen: you can go offline." />

</div>

The assistant keeps the internet rule and reminds you until you do it. An order signed earlier and not synced is picked up when you open the chat.
