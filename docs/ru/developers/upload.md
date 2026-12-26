# Загрузить модель

<p class="sub">Скрипты, которые положили модели Brainblox on-chain, открыты. Используйте их для своей модели.</p>

Все скрипты в [репозитории игры](https://github.com/anontzi/brainblox).

<Tabs :labels="['Edgenet', 'Devnet (проверка программой)']">
<Tab>

Нативные транзакции ML-DSA-44, которые проверяет сама сеть:

```sh
npm install
node upload.mjs /path/to/model.gguf
```

Он записывает `txs.json` — список транзакций, который читает сайт. `--name` задаёт имя модели в каждом memo, `--out` — файл списка.

</Tab>
<Tab>

Каждая часть проверяется on-chain программой Brainblox; обычный wallet платит комиссии (около 0,000005 SOL за часть):

```sh
cd program && cargo build-sbf --arch v3 && cd ..
solana program deploy program/target/deploy/brainblox_pq.so --url devnet --keypair <wallet.json>
node upload-pq-devnet.mjs /path/to/model.gguf --program <program id> --key <wallet.json> --rpc <devnet rpc>
```

Он один раз регистрирует ключ ML-DSA-44, отправляет одну часть, читает её обратно и затем отправляет остальное; запустите снова, чтобы продолжить.

</Tab>
</Tabs>

Для mainnet Q404 загружена memo-транзакциями с manifest, подписанным нашим ключом ML-DSA-44 (`tools/upload-q404-mainnet.mjs`), а `tools/read-q404.mjs` собирает и проверяет её.
