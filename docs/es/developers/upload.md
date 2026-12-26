# Subir un modelo

<p class="sub">Los scripts que pusieron los modelos de Brainblox on-chain son abiertos. Úsalos para tu propio modelo.</p>

Todos los scripts están en el [repo del juego](https://github.com/anontzi/brainblox).

<Tabs :labels="['Edgenet', 'Devnet (verificado por un programa)']">
<Tab>

Transacciones ML-DSA-44 nativas, verificadas por la propia red:

```sh
npm install
node upload.mjs /path/to/model.gguf
```

Escribe `txs.json`, la lista de transacciones que lee la web. `--name` fija el nombre del modelo en cada memo y `--out` el archivo de la lista.

</Tab>
<Tab>

Cada pieza verificada on-chain por el programa de Brainblox; un wallet normal paga los fees (unos 0,000005 SOL por pieza):

```sh
cd program && cargo build-sbf --arch v3 && cd ..
solana program deploy program/target/deploy/brainblox_pq.so --url devnet --keypair <wallet.json>
node upload-pq-devnet.mjs /path/to/model.gguf --program <program id> --key <wallet.json> --rpc <devnet rpc>
```

Registra la clave ML-DSA-44 una vez, envía una pieza, la vuelve a leer y luego envía el resto; ejecútalo otra vez para continuar.

</Tab>
</Tabs>

Para mainnet, Q404 se subió como transacciones memo con un manifest firmado por nuestra clave ML-DSA-44 (`tools/upload-q404-mainnet.mjs`), y `tools/read-q404.mjs` lo reconstruye y lo verifica.
