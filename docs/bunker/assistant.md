# Assistant

<p class="sub">A chat for swap orders. Say it in your own words; Brainblox Q404-0.1 reads it on your device, with the internet off.</p>

## How it reads you

Type an order like `swap 0.2 SOL to USDC` or `swap 5 USDC to SOL`, or free wording like `turn half a sol into usdc`. Q404 also knows when a message asks for help, the order, a reset or the token list. Typed commands work too, and `help` lists them all: `swap`, `recipient`, `amount`, `flip`, `show`, `review`, `clear`, `tokens`.

Q404 only suggests: its reading goes through the same strict parser as a typed command, and the assistant shows "I read that as: …" and asks for whatever is missing (for example the amount or the token).

## From chat to the swap form

Once the order is complete, the chat opens the [Vault swap form](./vault#swap) with the order filled in. Check the price, sign offline with your PIN, then post the order to the yard, the same steps as a swap you fill in by hand. The assistant never signs by itself. It says why when an order cannot be done, for example another chain or a token the Vault does not hold.
