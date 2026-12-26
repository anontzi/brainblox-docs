# Upload a model

<p class="sub">The scripts that put Brainblox's models on chain are open. Use them for your own model.</p>

All scripts are in the [game repo](https://github.com/anontzi/brainblox).

<Tabs :labels="['Edgenet', 'Devnet (verified by a program)']">
<Tab>

Native ML-DSA-44 transactions, checked by the network itself:

```sh
npm install
node upload.mjs /path/to/model.gguf
```

It writes `txs.json`, the list of transactions the website reads. `--name` sets the model name in each memo and `--out` the list file.

</Tab>
<Tab>

Every piece verified on chain by the Brainblox program; an ordinary wallet pays the fees (about 0.000005 SOL a piece):

```sh
cd program && cargo build-sbf --arch v3 && cd ..
solana program deploy program/target/deploy/brainblox_pq.so --url devnet --keypair <wallet.json>
node upload-pq-devnet.mjs /path/to/model.gguf --program <program id> --key <wallet.json> --rpc <devnet rpc>
```

It registers the ML-DSA-44 key once, sends one piece, reads it back, then sends the rest; run it again to resume.

</Tab>
</Tabs>

For mainnet, Q404 was uploaded as memo transactions with a manifest signed by our ML-DSA-44 key (`tools/upload-q404-mainnet.mjs`), and `tools/read-q404.mjs` rebuilds and checks it.
