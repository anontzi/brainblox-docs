# Run your own relayer

<p class="sub">Anyone can execute BloxVault orders and earn their fee. Run the relayer from the repo with your own wallet: it watches the yard and sends every order it can, on mainnet.</p>

## What you earn and what you pay

- **You earn** the fee written in each order you land: on mainnet 0.001 SOL plus 0.1% of what the order sends (paid in USDC when the order sends USDC).
- **You pay** Solana's transaction fee for each order you send, and the rent of any account the order needs and does not cover: a destination's token account is covered by the order's fee, and the first swap through Pump for a vault also makes Pump's small per-buyer account.
- **First in wins.** If someone else lands an order first, yours is refused in simulation, before anything is sent, so it costs you nothing.
- **You never hold anyone's funds.** The program checks every order's ML-DSA signature and pays you only the fee written in it. A relayer cannot change an order.

## What you need

- Node.js 20 or newer and git.
- A **new wallet just for the relayer**, with a little SOL for transaction fees (0.05 SOL is plenty to start). Never use your main wallet.
- A **mainnet RPC URL** from an RPC provider. The public mainnet RPC is rate-limited and not meant for this.

## Set it up

<div class="steps">

### Get the code

```sh
git clone https://github.com/anontzi/brainblox-openrelay
cd brainblox-openrelay
npm install
```

### Make the relayer's wallet

```sh
solana-keygen new -o relayer.json
```

Send it a little SOL from another wallet. Keep `relayer.json` private: it is the key that pays the fees and receives what you earn.

### Run it on mainnet

```sh
MAINNET_RPC_URL=<your mainnet RPC URL> \
MAINNET_PROGRAM_ID=3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743 \
MAINNET_RELAYER_KEY=relayer.json \
MAINNET_SWAPS=1 \
WAIT=0 \
npm run relayer
```

`MAINNET_SWAPS=1` is required: every mainnet order from the bunker is a version 3 order, and without it the relayer refuses them. `WAIT=0` makes it execute an order as soon as it sees it in the yard; the official relayer waits 120 seconds, so you get there first.

### Check it

```sh
curl http://localhost:8787/mainnet/health
```

It shows the program, your relayer's address and its minimum fee. Every order it lands is logged as `mainnet: yard order #… executed after …s: <transaction>`.

</div>

## Settings

| Setting | What it does |
|---|---|
| `MAINNET_RPC_URL`, `MAINNET_PROGRAM_ID` | Your RPC and the BloxVault program |
| `MAINNET_RELAYER_KEY` or `MAINNET_RELAYER_KEY_JSON` | The relayer's keypair: a file path, or the same JSON array as text for hosts that only take environment variables |
| `MAINNET_SWAPS=1` | Run version 3 orders, which every mainnet order from the bunker is (required) |
| `WAIT` | Seconds an order waits in the yard before this relayer runs it (default 120) |
| `MIN_FEE` | Lamports an order must pay for this relayer to send it (default 10,000) |
| `PORT` | HTTP port (default 8787) |
| `YARD_WATCH=0` | Turn the yard watcher off and only take orders over HTTP |
| `JUPITER_API_KEY` | Optional, for Jupiter's API |
| `DEVNET_RPC_URL`, `DEVNET_PROGRAM_ID`, `DEVNET_RELAYER_KEY` | Also serve devnet with test SOL (program `eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`) |

You do not need to open the HTTP port to earn: the yard watcher finds the orders by itself. Open it only if you want apps to send orders to your relayer directly (see [Official relayer](./relayer) for the API).

::: tip Not audited
BloxVault is a verified build on mainnet, final (nobody can upgrade it) but not audited yet. Keep only a little SOL in the relayer's wallet.
:::
