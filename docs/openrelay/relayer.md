# Official relayer

<p class="sub">A small program anyone can run. It takes a signed order, checks it, simulates it and sends it, paying Solana's fee from its own wallet.</p>

## What it does

<div class="steps">

### Takes the signed order
Over HTTP: the order (158 bytes) and its ML-DSA signature, as base64.

### Checks it
Right network and program, a kind it knows, a fee at least its minimum, not expired, and the vault's next order number.

### Simulates it
Nothing is sent if the program would refuse it, so a bad order costs the relayer nothing.

### Sends it
As a v1 transaction, signed by the relayer's own Ed25519 wallet as fee payer. The program pays the relayer back the fee written in the order.

</div>

The relayer never holds anyone's funds and cannot change an order. The worst it can do is not send it, and then anyone else can.

## Run one

```sh
RPC_URL=https://api.devnet.solana.com \
PROGRAM_ID=eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm \
NETWORK=devnet RELAYER_KEY=relayer-keypair.json \
npm run relayer
```

`PORT` (default 8787) and `MIN_FEE` (lamports an order must pay, default 10,000) are optional.

## HTTP API

| Request | What it does |
|---|---|
| `GET /health` | program, network, relayer address, minimum fee |
| `GET /vault/<public key>` | vault address, state, next order number, balance and the rent it needs (public key as base64) |
| `POST /vault {publicKey}` | makes the vault once its address holds enough SOL for its rent |
| `POST /order {order, signature}` | checks, simulates and sends a signed order |

Errors come back as `{ "error": "…" }` with status 400, in plain words (for example "the vault expects order number 3, this is 2").

::: info Coming
A relayer that runs all the time, for the UI in the bunker page and in-game.
:::
