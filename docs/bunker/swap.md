# Swap

<p class="sub">Build an order offline, sign it with your ML-DSA key, send it online, then deposit from any wallet. Brainblox takes no fee.</p>

## Assets

Each chain's native coin and its main stablecoins, as listed by NEAR Intents 1Click:

| Chain | Assets |
|---|---|
| Solana | SOL, USDC, USDT |
| Ethereum | ETH, USDC, USDT |
| Base | ETH, USDC |
| BNB Chain | BNB, USDC, USDT |
| Robinhood Chain | ETH, USDG, USDe |

## Steps

<div class="steps">

### Sign in and go offline
Sign in with the same ML-DSA-44 key as the game, then turn your internet off. While you are online the form is locked.

### Fill in and sign
Pick the chain and token to swap from and to, the amount, the recipient and the refund address, and sign with your PIN.

<Fig src="/img/gate-offline.webp" caption="Offline: build and sign the order." />

### Turn the internet on to sync
A memo `bbx swap v1 <sha256 of the order>` goes to Solana Edgenet, signed with your key. The swap relayer checks that memo (signer and sha256), then asks 1Click for a quote with a deposit address.

### Deposit, then go offline
Send the exact amount to the deposit address from any wallet or exchange (a phone can scan the QR). 1Click swaps and delivers to the recipient, or refunds to the refund address. Once the deposit is seen you can turn the internet off.

</div>

::: tip Nobody holds your coins
Neither the game nor the swap relayer ever holds your coins. Only the 1Click fee applies.
:::
