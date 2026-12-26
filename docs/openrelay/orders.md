# Orders

<p class="sub">An order is 158 bytes (version 1), 238 bytes (version 2) or 279 bytes (version 3, with USDC and swaps), signed offline with ML-DSA-44. The program reads the same bytes and checks every field before anything moves.</p>

## The fields

| Bytes | Field | What the program checks |
|---|---|---|
| 0–18 | `"brainblox-openrelay"` | must match |
| 19 | version, `1` | must match |
| 20 | network: `1` devnet, `2` mainnet | must match the network the program was built for |
| 21–52 | program address | must be this program |
| 53–84 | vault address | must be the vault in the instruction |
| 85–92 | order number | must be the vault's next number; it goes up by one when the order runs |
| 93–100 | expires (unix seconds) | refused after this time |
| 101 | kind: `1` send SOL, `2` close the vault | unknown kinds are refused |
| 102–133 | destination | must be the destination account in the instruction |
| 134–141 | amount (lamports) | sent to the destination; `0` for a close |
| 142–149 | fee (lamports) | paid to whoever sends the order |
| 150–157 | minimum received | swaps: the least the destination must receive; `0` for other version 3 orders |
| 158–189 | burn token mint (version 2) | burned from the vault's token account; all zeros for none |
| 190–197 | burn amount (version 2) | raw token units; on mainnet the bunker writes 69 $BBLX |
| 198–229 | platform address (version 2) | paid the platform fee; all zeros for none |
| 230–237 | platform fee (version 2) | lamports; the bunker writes 0 |
| 238 | what leaves the vault (version 3) | `0` SOL, `1` USDC |
| 239–270 | token a swap buys (version 3) | its mint; all zeros for SOL |
| 271–278 | fee in USDC (version 3) | raw units, paid to whoever sends the order when USDC leaves the vault |

Version 1 orders run on the devnet program everyone uses (`eyr2uY8w…`). Version 2 orders run on the mainnet program and its devnet test copy (`92cERu4E…`); the burn and the platform fee are signed like the rest, so nobody can skip or change them.

Version 3 orders run on the mainnet program: kind `3` sends USDC, kind `4` swaps SOL or USDC through Jupiter for at least the minimum received. Whoever executes a swap picks the route; the program checks that no more than the amount left the vault and at least the minimum arrived.

The signature is 2,420 bytes. An `Execute` instruction is 2,579 bytes (2,659 for version 2), so it is sent as a v1 transaction (up to 4,096 bytes, live on mainnet since September 2026). One order with its ML-DSA check uses about 275,000 compute units.

## Why each field is there

- **Program, network and vault** stop an order from being used anywhere else.
- **Order number** stops replays: each order runs once, in order. A refused order does not use up its number.
- **Expires** stops anyone from holding an order and sending it much later.
- **Destination, amount and fee** are signed, so nobody can change where the SOL goes or raise their own fee.

## Error codes

| Code | Name | Meaning |
|---|---|---|
| 3 | WrongVaultAddress | the vault address does not match the key |
| 4 | VaultExists | the vault is already made |
| 5 | NotAVault | not an open vault |
| 6 | WrongDomain | not a Brainblox order |
| 7 | WrongNetwork | signed for another network |
| 8 | WrongProgram | signed for another program |
| 9 | WrongVault | signed for another vault |
| 10 | UnknownKind | unknown order kind |
| 11 | WrongDestination | another destination than the one signed |
| 12 | WrongOrderNumber | already done, or not its turn yet |
| 13 | Expired | the order has expired |
| 14 | BadSignature | the signature does not match the vault's key |
| 15 | NotEnoughFunds | more than the vault holds, or its rent |
| 16 | BadOrder | a close order with an amount |
| 17 | TooBig | more than 1 SOL or 100 USDC in one order |
| 18 | BadTokenAccounts | wrong token accounts for this order |
| 19 | NotEnoughTokens | the vault holds fewer tokens than the order needs |
| 20 | BadSwap | the swap route did something it may not |
| 21 | TooLittleOut | the swap gives less than the signed minimum |

Full spec: [ORDER.md](https://github.com/anontzi/brainblox-openrelay/blob/main/ORDER.md)
