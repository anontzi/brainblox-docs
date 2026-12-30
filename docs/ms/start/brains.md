# Otak-otaknya

<p class="sub">Model sembang kami sendiri menjalankan permainan. Tiga model lagi disimpan di Solana.</p>

## Q404 Spark

Model kami sendiri, dilatih dari kosong oleh Brainblox: 10.4 juta parameter, fail 20 MB, JavaScript biasa dalam pelayar. Ia menjawab soalan tentang Brainblox, mengenal tokoh terkenal dalam kripto, mengaku bila tidak tahu dan membaca order swap. Bahasa Inggeris sahaja. Ia sangat kecil: boleh tersilap, dan salah taip boleh mengelirukannya. **Di Solana mainnet** sebagai 28,928 kepingan, dengan satu [manifest](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq).

Digunakan oleh permainan dalam pelayar dan terminal, serta Assistant di bunker.

Jalankan sendiri: [Ollama](https://ollama.com/brainblox/q404-spark) · [Hugging Face](https://huggingface.co/brainblox/q404-spark) · [npm](https://www.npmjs.com/package/q404-spark)

```
ollama run brainblox/q404-spark
npx q404-spark "What is Brainblox?"
```

## Brainblox Q404-0.1 <span class="pill live">mainnet</span>

Model kami yang hanya membaca order swap: 3.8 MB, di Solana mainnet dalam 5,218 transaksi memo, manifest ditandatangani dengan ML-DSA-44. Ia sandaran bagi order yang tidak dibaca Spark, dan juga ada di [npm dan Hugging Face](../developers/q404).

## Model terbuka di Solana

- **Lite** <span class="pill">Edgenet</span>: SmolLM2-135M, 105.5 MB dalam 25,746 kepingan di Edgenet. Juga [peta Minecraft](../developers/minecraft).
- **Core** <span class="pill">Edgenet</span> <span class="pill devnet">devnet</span>: Qwen3.5-0.8B, 533 MB dalam 130,010 kepingan di Edgenet, dan di devnet, tempat program kami menyemak tandatangan ML-DSA-44 setiap kepingan.

Kedua-duanya dijalankan dari [terminal](./terminal).
