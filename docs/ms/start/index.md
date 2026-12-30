# Apa itu Brainblox

<p class="sub">Permainan di mana setiap blok ialah satu bait AI sebenar, disimpan di Solana dan ditandatangani secara pasca-kuantum. Permainan dan AI berjalan di komputer anda sendiri, dengan internet dimatikan jika anda mahu.</p>

<Fig src="/img/landing.webp" caption="brainblox.world" />

## Ideanya

Brainblox memotong fail model AI (GGUF) kepada kepingan dan meletakkan setiap kepingan di Solana, setiap satu ditandatangani dengan **ML-DSA-44**, tandatangan pasca-kuantum yang diseragamkan oleh NIST (FIPS 204). Dalam permainan, model itu menjadi dunia di mana **satu blok = satu bait**. Model yang sama sentiasa membina dunia yang sama.

Sembang berjalan pada peranti anda: permainan memuatkan Q404 Spark, menyemak cap jarinya, kemudian meminta anda mematikan internet.

## Apa yang ada on-chain

| | Di mana | Apa |
|---|---|---|
| **Q404 Spark** | Solana mainnet | Model sembang kami 20 MB, 28,928 kepingan dan satu [manifest](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq), berjalan dalam permainan dan bunker |
| **Brainblox Q404-0.1** | Solana mainnet | Model kami sendiri bersaiz 3.8 MB, 5,218 transaksi memo dan manifest yang ditandatangani dengan kunci ML-DSA-44 kami |
| **Lite** (SmolLM2-135M) | Solana Edgenet | 105.5 MB dalam 25,746 kepingan |
| **Core** (Qwen3.5-0.8B) | Solana Edgenet | 533 MB dalam 130,010 kepingan |
| **Core di devnet** | Solana devnet | Kesemua 380,370 kepingan telah dimuat naik; setiap satu ditolak on-chain jika tandatangan ML-DSA-44nya tidak sah |

Lebih lanjut dalam [Tiga otak](./brains) dan [Bukti on-chain](../developers/on-chain).

## Apa yang boleh anda buat

<div class="cards">
  <a class="card" href="./browser"><span class="ico">🌐</span><b>Main dalam pelayar</b><span class="d">Tanpa pemasangan. Spark dimuatkan dan anda main.</span></a>
  <a class="card" href="./terminal"><span class="ico">💻</span><b>Main dari terminal</b><span class="d">Satu arahan, model penuh di komputer anda.</span></a>
  <a class="card" href="../bunker/"><span class="ico">🏚️</span><b>Swap dari bunker</b><span class="d">Order ditandatangani di luar talian dengan kunci ML-DSA anda.</span></a>
  <a class="card" href="../openrelay/"><span class="ico">🔐</span><b>Vault open relay</b><span class="d">Di devnet: vault yang hanya boleh digerakkan oleh kunci anda.</span></a>
</div>

::: info Rangkaian ujian
Edgenet dan devnet ialah rangkaian ujian Solana dan boleh ditetapkan semula. Q404-0.1 berada di mainnet.
:::
