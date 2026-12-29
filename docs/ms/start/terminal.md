# Main dari terminal

<p class="sub">Satu arahan menjalankan permainan dengan Q404 Spark pada komputer anda sendiri, di macOS atau Linux.</p>

<div class="steps">

### Jalankan arahan

```sh
curl -fsSL https://brainblox.world/play.sh | bash
```

Ia memerlukan Node.js 20 atau lebih baharu. Permainan diletakkan di `~/brainblox` dan membuka `http://localhost:8000`.

### Matikan internet
Sebelum permainan bermula ia meminta anda pergi luar talian, sama seperti dalam pelayar.

### Guna kunci yang sama
Versi terminal mempunyai storan sendiri, jadi ia bermula tanpa kunci. Tekan **I have 24 words** dan taip perkataan kunci yang sudah anda guna. Lihat [Kunci sama di mana-mana](../key/same-key).

</div>

## Atau jalankan model terbuka

Core dan Lite berjalan dengan llama.cpp (pada Mac skrip memasangnya dengan Homebrew). Model dimuat turun sekali sahaja.

```sh
curl -fsSL https://brainblox.world/play-llm.sh | bash            # Core: Qwen3.5-0.8B, 533 MB
curl -fsSL https://brainblox.world/play-llm.sh | bash -s lite    # Lite: SmolLM2-135M, 105 MB
```
