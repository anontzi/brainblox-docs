# 上传模型

<p class="sub">把 Brainblox 的模型放上链的脚本是开源的。你可以用它们上传自己的模型。</p>

所有脚本都在 [游戏仓库](https://github.com/anontzi/brainblox) 中。

<Tabs :labels="['Edgenet', 'Devnet（由程序校验）']">
<Tab>

原生 ML-DSA-44 交易，由网络本身校验：

```sh
npm install
node upload.mjs /path/to/model.gguf
```

它会写出 `txs.json`，也就是网站读取的交易列表。`--name` 设置每条 memo 中的模型名，`--out` 设置列表文件。

</Tab>
<Tab>

每一块都由 Brainblox 程序在链上校验；普通 wallet 支付费用（每块约 0.000005 SOL）：

```sh
cd program && cargo build-sbf --arch v3 && cd ..
solana program deploy program/target/deploy/brainblox_pq.so --url devnet --keypair <wallet.json>
node upload-pq-devnet.mjs /path/to/model.gguf --program <program id> --key <wallet.json> --rpc <devnet rpc>
```

它先注册一次 ML-DSA-44 密钥，发送一块并读回校验，再发送其余部分；重新运行即可断点续传。

</Tab>
</Tabs>

在 mainnet 上，Q404 以 memo 交易上传，并附带由我们的 ML-DSA-44 密钥签名的 manifest（`tools/upload-q404-mainnet.mjs`），`tools/read-q404.mjs` 可以重建并校验它。
