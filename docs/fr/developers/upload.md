# Uploader un modèle

<p class="sub">Les scripts qui ont mis les modèles de Brainblox on-chain sont ouverts. Utilisez-les pour votre propre modèle.</p>

Tous les scripts sont dans le [repo du jeu](https://github.com/anontzi/brainblox).

<Tabs :labels="['Edgenet', 'Devnet (vérifié par un programme)']">
<Tab>

Des transactions ML-DSA-44 natives, vérifiées par le réseau lui-même :

```sh
npm install
node upload.mjs /path/to/model.gguf
```

Il écrit `txs.json`, la liste des transactions que lit le site. `--name` règle le nom du modèle dans chaque memo et `--out` le fichier de liste.

</Tab>
<Tab>

Chaque morceau est vérifié on-chain par le programme Brainblox ; un wallet ordinaire paie les fees (environ 0,000005 SOL par morceau) :

```sh
cd program && cargo build-sbf --arch v3 && cd ..
solana program deploy program/target/deploy/brainblox_pq.so --url devnet --keypair <wallet.json>
node upload-pq-devnet.mjs /path/to/model.gguf --program <program id> --key <wallet.json> --rpc <devnet rpc>
```

Il enregistre la clé ML-DSA-44 une fois, envoie un morceau, le relit, puis envoie le reste ; relancez-le pour reprendre.

</Tab>
</Tabs>

Pour mainnet, Q404 a été uploadé en transactions memo avec un manifest signé par notre clé ML-DSA-44 (`tools/upload-q404-mainnet.mjs`), et `tools/read-q404.mjs` le reconstruit et le vérifie.
