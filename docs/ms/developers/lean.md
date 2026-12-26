# Lean checks

<p class="sub">Beri pautan GitHub, dan komputer anda sendiri menyemak kodnya: setiap bukti Lean 4 oleh Lean sendiri, setiap projek Rust oleh cargo. Kemudian AI kecil menerangkan ralat dalam perkataan mudah.</p>

<Fig src="/img/check-ok.webp" caption="Menyemak repo: muat turun dahulu, kemudian semakan berjalan di luar talian." />

## Jalankannya

```sh
git clone https://github.com/anontzi/brainblox-lean && cd brainblox-lean
node check.mjs https://github.com/owner/repo
```

| Pilihan | Apa yang ia buat |
|---|---|
| `--install` | pasang Lean (elan) atau Rust (rustup) dahulu jika tiada |
| `VERBOSE=1` | turut mencetak output build |
| `CHECK_TIMEOUT_MIN=180` | build berhenti selepas 90 minit melainkan anda menukarnya |

Kod keluar ialah 0 apabila setiap projek lulus.

## Internet

Tiada apa dimuat turun sehingga anda menjalankan semakan, dan kemudian hanya apa yang diperlukan repo itu: klon dan, kali pertama repo memerlukannya, versi Lean, pakej Lean (cache Mathlib kira-kira 5 GB kali pertama) dan crate Rust. Muat turun itu berlaku dahulu, kemudian alat memberitahu bahawa internet boleh dimatikan, dan semakan serta AI berjalan di luar talian.

## Maksud sesuatu keputusan

| Baris | Maksud |
|---|---|
| `✓ proofs: every proof checked by Lean (12 theorems)` | `lake build` lulus tanpa `sorry` |
| `⚠ proofs: builds, but 2 proofs are left as sorry` | ia boleh dibina, tetapi beberapa bukti belum siap |
| `✓ tool: compiles (Rust)` | `cargo check` lulus |
| `✗ proofs: 3 errors` | ralat menyusul, dengan fail, baris dan mesej Lean sendiri |
| `– tool: skipped, Rust (rustup) is not installed` | alatnya tiada |
| `– program: skipped, a Solana program` | program on-chain, dibina dengan `cargo build-sbf` apabila Solana CLI dipasang |
| `✗ tool: needs a newer Rust` | satu kebergantungan perlukan Rust lebih baharu (`--install` menjalankan `rustup update`) |

::: tip Keputusan tidak pernah datang daripada AI
Lulus atau gagal datang daripada Lean dan cargo. AI hanya menerangkan ralat, dan sebagai model kecil ia boleh silap.
:::

::: warning Semak repo yang anda percayai sahaja
Membina projek menjalankan langkah build projek itu sendiri (`lakefile.lean`, `build.rs`, makro) di komputer anda.
:::

## Contoh: peraturan ganjaran kami, dibuktikan

Repo ini termasuk `examples/brainblox-rewards`: pembahagian ganjaran dibuktikan dalam Lean (9 teorem), contohnya bahawa pengisian tidak pernah membayar lebih daripada pool. Workflow GitHub Actions menyemak bukti Lean, penyemak Rust dan ujian alat pada setiap push.

Sumber: [github.com/anontzi/brainblox-lean](https://github.com/anontzi/brainblox-lean)
