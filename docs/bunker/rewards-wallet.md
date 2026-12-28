# Rewards wallet

<p class="sub">Bind the public address of the Solana wallet that holds your $BBLX to your ML-DSA key. One memo, no wallet connection.</p>

<Fig src="/img/rewards-bind.webp" caption="The Rewards wallet tab." small />

<div class="steps">

### Open it
The **Rewards wallet** tab on the bunker page and app, or the button in the game's Rewards terminal.

### Paste your wallet address
The public address of the Solana wallet that holds your $BBLX, and tick "I understand this is for good".

### Bind forever
You must be online. The binding is one memo, `brainblox bind | wallet <address> | ML-DSA-44`, signed with your ML-DSA key and sent to Solana Edgenet.

</div>

Rewards only ever go to the bound address, so binding someone else's address gains nothing. The first binding of a key counts, and a wallet belongs to the first key that bound it.

::: info Someone bound your wallet first?
Send 0 SOL from that wallet to itself on Solana mainnet with the memo `brainblox bind <your ML-DSA address>`. That proves the wallet is yours, and the rewards script follows it.
:::

How rewards are counted: [Rewards](../play/rewards).
