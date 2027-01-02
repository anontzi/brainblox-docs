# Billboards <span class="sb new">New</span>

<p class="sub">Anyone can put an ad inside BrainBlox World. You pay with $BBLX from your vault, and if someone takes your spot over, you are paid by the new renter.</p>

::: info Status
The billboard program is on Solana mainnet and the board is open. The rent screen in the web app is not published yet.
:::

## The 20 spots

| Spot | Kind | First rent | Shows |
|---|---|---|---|
| #1 | Main videotron, at the start point | 100,000 BBLX | Picture or video |
| #2 to #5 | Videotron | 50,000 BBLX | Picture or video |
| #6 to #20 | Banner | 25,000 BBLX | Picture |

The first rent of an empty spot is burned in full.

Banner shapes: #7, #12 and #17 are square (1:1), #9, #14 and #19 are tall (2:3), and the rest are wide (2:1). All videotrons are wide (2:1).

## What you send

- A PNG or JPG picture. It is cropped from the middle to the shape of the spot.
- A title (up to 32 characters). A description (up to 100) and an X username are optional.
- On videotrons you can add an MP4 instead: up to 10 seconds and 3 MB, played without sound. A video costs **0.1 SOL** more, paid to the platform vault.

The payment writes a fingerprint of your ad into the spot, so the spot can only show what you paid for. **The ad cannot be edited after paying.** The server that shows the ads can hide one, and a video fee is not refunded if that happens.

## Takeover

Anyone can take over a rented spot by paying **1.25 times** the last price. That payment is split like this:

- the previous owner gets **1.12 times** what they paid, at once,
- everyone who owned the spot before them shares **0.05 times** that price, in equal parts,
- the rest is **burned**. With no former owner yet, the 0.05 share is burned too.

::: warning
Nothing comes back if nobody takes your spot over. Rent it for the ad, not for profit.
:::

### Example on the main videotron

| Who rents | Pays | Goes to the previous owner | Shared by former owners | Burned |
|---|---|---|---|---|
| Alice (empty spot) | 100,000 | | | 100,000 |
| Bob takes it over | 125,000 | Alice gets 112,000 | | 13,000 |
| Carol takes it over | 156,250 | Bob gets 140,000 | Alice can claim 6,250 | 10,000 |

Amounts are in BBLX. Each vault order also burns 69 BBLX.

## Claim your share

Former owners claim their share themselves, whenever they like. A claim is a vault order, so it burns 69 BBLX.

## Certificate NFT

Each spot has one certificate, a Metaplex Core NFT in the collection [BrainBlox Billboards](https://solscan.io/account/3nqtTTfJCYo4uwVsYgqustXath7QBgTUAJB1RMsjmSk3). Whoever holds the spot holds the certificate, and a takeover moves it to the new owner. It is frozen: you cannot transfer or sell it yourself.

## Check it on-chain

- Program: [`DzJ4X7mrMsDsH9ZuqZnQSmxjsabcEqCQjjJGj2Mxd39v`](https://solscan.io/account/DzJ4X7mrMsDsH9ZuqZnQSmxjsabcEqCQjjJGj2Mxd39v), a [verified build](https://verify.osec.io/status/DzJ4X7mrMsDsH9ZuqZnQSmxjsabcEqCQjjJGj2Mxd39v)
- Code: [bloxvault-gate/billboard](https://github.com/anontzi/bloxvault-gate/tree/main/billboard)

::: warning
The program is not audited and its deployer can upgrade it.
:::
