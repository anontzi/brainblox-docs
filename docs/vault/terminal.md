# BloxVault from the terminal

One tool, three separate parts. Stop after the part you need.

| Part | Chain | What it does | Gas |
|---|---|---|---|
| **1. Vault** | Solana | make it, deposit, send, close | SOL |
| **2. DeFi** | Solana | swap, perps, bridge to X Layer, launch a coin | SOL |
| **3. X Layer** | X Layer | a second vault: send, bridge back to Solana | OKB |

Your 24 words work for all three. The Solana vault and the X Layer vault are **two different vaults with different addresses**. Do not send X Layer funds to a Solana address, or the other way round.

::: warning Read this first
The programs are not audited and can still be upgraded. Start with a small amount you can afford to lose.
:::

## What you need

- [Node.js](https://nodejs.org) 20 or newer, and git
- Some SOL. Making a vault costs about 0.09 SOL
- Only for part 3: a little OKB

## Install

```sh
git clone https://github.com/anontzi/bloxvault-gate
cd bloxvault-gate
npm install
```

## Your key (needed once)

New here:

```sh
npm run vault new
```

You choose a password for this computer and get 24 words. Write them on paper. Anyone who has them owns the vault, and nobody can bring them back for you.

Already have 24 words from the Brainblox app or game:

```sh
npm run vault restore
```

Your seed is saved encrypted in `~/.bloxvault/key.json`. The words and the password are never sent anywhere.

## Part 1: Vault (Solana)

### Make it

```sh
npm run vault status
```

This shows your **setup address**. It only pays network fees and the opening cost. Send it about 0.09 SOL, then:

```sh
npm run vault create
```

When it is done you get your **vault address**.

### Deposit

Send SOL or tokens to the **vault address** from any wallet. Check it with `npm run vault status`.

Every order burns 69 BBLX from the vault. The vault gets its first BBLX when it is made, and you can deposit more.

### Send

```sh
npm run vault send sol 0.1 <address>
npm run vault send usdc 5 <address>
```

The tool shows what will happen and waits for you to type `yes`. That is true for every command that moves money.

### Leave

That is all for a vault. To leave: send everything out, then `npm run vault close` and `npm run vault sweep <your wallet>`.

## Part 2: DeFi (Solana, optional)

### Swap

```sh
npm run vault swap sol usdc 0.1
```

`sol`, `usdc`, `bblx` or any mint address. Routed by Jupiter, with 1% slippage.

### Perps

```sh
npm run vault perps
npm run vault perps long 10 2
npm run vault perps close long
```

SOL on Jupiter Perps. `long 10 2` puts in 10 USDC at 2x. The smallest position is 10 USDC and the highest leverage is 5x. You can lose all you put in.

### Bridge to X Layer

```sh
npm run vault bridge 5 xlayer
```

USDC from your Solana vault to your own X Layer vault through Circle. You can also give any `0x` address instead of `xlayer`. Circle takes a fee, shown before you confirm.

### Launch a coin

```sh
npm run vault -- launch --name "My Coin" --ticker MYC --image logo.png
```

Optional: `--about`, `--x`, `--telegram`, `--website`. The coin launches on Pump.fun from your vault, with an address ending in `BLoX`. Creator fees are split 80% to your vault and 20% to the platform.

```sh
npm run vault fees
npm run vault fees <mint>
```

The first shows what is waiting, the second collects it. Keep the `--` before `launch`, so npm passes the options on.

## Part 3: X Layer (optional)

This is a separate vault on X Layer. Every order is signed twice: by an owner key made from your 24 words, and by your ML-DSA key. The owner wallet pays the gas in OKB.

```sh
npm run vault xlayer
```

Shows the **owner wallet** (send a little OKB here for gas) and the **vault address** (send funds here).

```sh
npm run vault xlayer create
npm run vault xlayer send usdc 1 0xAddress
npm run vault xlayer send okb 0.001 0xAddress
npm run vault xlayer bridge all
npm run vault xlayer sweep 0xYourWallet
```

`bridge` sends USDC from the X Layer vault back to your Solana vault. `sweep` takes back the OKB left on the owner wallet.

Already have an X Layer vault owned by another wallet? Point `BLOXVAULT_XKEY` at a file holding that wallet's private key:

```sh
BLOXVAULT_XKEY=/path/to/key.txt npm run vault xlayer
```

### Trade perps with USDC from X Layer

Perps run on Solana, so the USDC comes over first:

```sh
npm run vault xlayer bridge all
npm run vault perps long 10 2
npm run vault perps close long
npm run vault bridge 10 xlayer
```

Wait for each bridge to arrive (`status` or `xlayer`) before the next command.

## If something fails

- **"not enough SOL"**: the message says which address needs it and how much.
- **"there is no vault yet"**: run `create` first.
- **The network is busy**: run `status` before you try again, so you do not send twice.
- You can point the tool at your own RPC with `BLOXVAULT_RPC=https://…`.
