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
- Some SOL. Making a vault costs about 0.1 SOL
- Only for part 3: a little OKB

## Install

```sh
git clone https://github.com/anontzi/bloxvault-gate
cd bloxvault-gate
npm install
```

## Before you start

Run one command at a time, inside the `bloxvault-gate` folder.

- When it asks for a **password**, what you type does not show. That is normal: type it and press Enter.
- When it asks `Type yes to go ahead`, read the summary above it first. Anything else cancels and nothing is sent.
- `npm install` may warn about vulnerabilities. Do not run `npm audit fix --force`.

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

You will see something like this:

```
Setup address  FCCH…Vg5L   (0 SOL, pays network fees)
Vault          not made yet. Send at least 0.0936585 SOL to the setup address, then run "create".
```

This shows your **setup address**. It only pays network fees and the opening cost. Send it about 0.1 SOL, then:

```sh
npm run vault create
```

Type your password, then `yes`. It prints `Creating the account…` and `Buying the first BBLX…`, which takes a few seconds. When it is done you get your **vault address**. If it stops halfway, run `npm run vault create` again.

### How orders are approved

A new vault made with this tool has its ML-DSA-44 signatures checked by Blueshift's [Vector](https://github.com/blueshift-gg/vector) program and its [ML-DSA-44 verifier](https://github.com/blueshift-gg/vector-mldsa44). Every order still needs both your vault key and your ML-DSA key.

Blueshift can still upgrade those two programs and their audit is not complete. The Lean proofs do not cover this path. [Details in the source](https://github.com/anontzi/bloxvault-gate#vector-approvals-ml-dsa-44-through-blueshifts-vector).

### Deposit

You now have two addresses. Deposits go to the **vault address**, not the setup address.

| Address | What goes there |
|---|---|
| Setup address | only the SOL for opening and network fees |
| Vault address | everything you want the vault to hold |

A first test: about 0.05 SOL. Add at least 10 USDC (11 is comfortable) if you also want to try perps and the bridge. Send them from any wallet. Check it with `npm run vault status`.

Every order burns 69 BBLX from the vault. The vault gets its first BBLX when it is made, and you can deposit more.

### Check it

```sh
npm run vault status
```

After the deposit it looks like this:

```
Setup address  FCCH…Vg5L   (0.0245 SOL, pays network fees)
Vault address  6FUh…nLS6   (deposit here)

  SOL   0.05
  BBLX  12878.86   (186 orders left)
  USDC  12.2
```

`SOL` and `USDC` are what you deposited. `BBLX` was bought when the vault was made, and `orders left` is how many orders it can still pay for. The SOL on the setup address pays network fees, so leave a little there.

### Send

Replace `YOUR_WALLET` with the address you are sending to.

```sh
npm run vault send sol 0.005 YOUR_WALLET
npm run vault send usdc 1 YOUR_WALLET
```

The tool shows what will happen and waits for you to type `yes`. That is true for every command that moves money.

```
  Send           0.005 SOL
  To             YOUR_WALLET
  Also           69 BBLX burned

Type yes to go ahead: yes
Done: https://solscan.io/tx/…
```

Open the link to see the transaction.

### Leave

That is all for a vault. To leave: send everything out, then `npm run vault close` and `npm run vault sweep <your wallet>`.

## Part 2: DeFi (Solana, optional)

### Swap

```sh
npm run vault swap sol usdc 0.1
```

`sol`, `usdc`, `bblx` or any mint address. Routed by Jupiter, with 1% slippage.

You see the price before anything is sent:

```
  Swap           0.01 SOL
  You get about  0.6036 USDC
  At least       0.5976 USDC
  Route          Meteora DLMM Pro
  Also           69 BBLX burned

Type yes to go ahead:
```

Answer soon, because prices move. If the swap fails, run the command again for a new price.

### Perps

```sh
npm run vault perps
npm run vault perps long 10 2
npm run vault perps close long
```

After `Done`, Jupiter fills the request a moment later. Check with `npm run vault perps`:

```
SOL price  $60.37
Vault USDC 2.81
long: size $20, entry $60.34, profit before fees $0.01
short: none
```

If it still says `none`, wait half a minute and check again. Close it with `npm run vault perps close long`.

```
  Close          SOL long on Jupiter Perps
  Also           69 BBLX burned

Type yes to go ahead:
```

Type `yes`. Jupiter closes it a moment later and the USDC comes back to the vault. Run `perps` again until it says `long: none`.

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

Like every Solana order, a launch reads Blueshift's Afterglow `Latest` account, so its transaction shows up in [that account's history](https://solscan.io/account/4CMuo1Av846ucgabiWVtL7Kyub6SGjhfXNz1RoZyfXMk). The coin itself is not stored there.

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
