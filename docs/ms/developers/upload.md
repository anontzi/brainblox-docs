# Muat naik model

<p class="sub">Skrip yang meletakkan model Brainblox on-chain adalah terbuka. Gunakannya untuk model anda sendiri.</p>

Semua skrip ada dalam [repo permainan](https://github.com/anontzi/brainblox).

<Tabs :labels="['Edgenet', 'Devnet (disahkan oleh program)']">
<Tab>

Transaksi ML-DSA-44 asli, disemak oleh rangkaian itu sendiri:

```sh
npm install
node upload.mjs /path/to/model.gguf
```

Ia menulis `txs.json`, senarai transaksi yang dibaca oleh laman web. `--name` menetapkan nama model dalam setiap memo dan `--out` fail senarai.

</Tab>
<Tab>

Setiap kepingan disahkan on-chain oleh program Brainblox; wallet biasa membayar fee (kira-kira 0.000005 SOL setiap kepingan):

```sh
cd program && cargo build-sbf --arch v3 && cd ..
solana program deploy program/target/deploy/brainblox_pq.so --url devnet --keypair <wallet.json>
node upload-pq-devnet.mjs /path/to/model.gguf --program <program id> --key <wallet.json> --rpc <devnet rpc>
```

Ia mendaftarkan kunci ML-DSA-44 sekali, menghantar satu kepingan, membacanya semula, kemudian menghantar selebihnya; jalankan semula untuk menyambung.

</Tab>
</Tabs>

Untuk mainnet, Q404 dimuat naik sebagai transaksi memo dengan manifest yang ditandatangani oleh kunci ML-DSA-44 kami (`tools/upload-q404-mainnet.mjs`), dan `tools/read-q404.mjs` membina semula dan menyemaknya.
