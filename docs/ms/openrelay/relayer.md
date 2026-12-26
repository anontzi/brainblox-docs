# Relayer rasmi

<p class="sub">Program kecil yang boleh dijalankan oleh sesiapa. Ia menerima order bertandatangan, menyemaknya, mensimulasikannya dan menghantarnya, membayar fee Solana dari wallet sendiri.</p>

## Apa yang ia buat

<div class="steps">

### Menerima order bertandatangan
Melalui HTTP: order (158 bait) dan tandatangan ML-DSAnya, dalam base64.

### Menyemaknya
Rangkaian dan program yang betul, jenis yang dikenalinya, fee sekurang-kurangnya minimumnya, belum luput, dan nombor order seterusnya vault.

### Mensimulasikannya
Tiada apa dihantar jika program akan menolaknya, jadi order yang buruk tidak menelan kos apa-apa kepada relayer.

### Menghantarnya
Sebagai transaksi v1, ditandatangani oleh wallet Ed25519 relayer sendiri sebagai pembayar fee. Program membayar balik relayer fee yang ditulis dalam order.

</div>

Relayer tidak pernah memegang dana sesiapa dan tidak boleh mengubah order. Perkara paling teruk yang boleh dilakukannya ialah tidak menghantarnya, dan kemudian orang lain boleh.

## Jalankan satu

```sh
RPC_URL=https://api.devnet.solana.com \
PROGRAM_ID=eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm \
NETWORK=devnet RELAYER_KEY=relayer-keypair.json \
npm run relayer
```

`PORT` (lalai 8787) dan `MIN_FEE` (lamport yang mesti dibayar order, lalai 10,000) adalah pilihan.

Untuk menjalankannya di mainnet dan memperoleh fee order, ikuti [Jalankan relayer sendiri](./run-relayer).

## API HTTP

| Permintaan | Apa yang ia buat |
|---|---|
| `GET /health` | program, rangkaian, alamat relayer, fee minimum |
| `GET /vault/<public key>` | alamat vault, keadaan, nombor order seterusnya, baki dan rent yang diperlukan (kunci awam dalam base64) |
| `POST /vault {publicKey}` | membuat vault sebaik alamatnya memegang SOL yang cukup untuk rent |
| `POST /order {order, signature}` | menyemak, mensimulasi dan menghantar order bertandatangan |
| `POST /rpc {method, params}` | untuk halaman: menghantar bacaan, simulasi dan transaksi yang ditandatangani oleh halaman itu sendiri ke RPC relayer (RPC awam mainnet menolak pelayar); kaedah lain ditolak |
| `GET /mainnet/quote?…` | untuk halaman: jawapan build Jupiter untuk swap, diminta oleh relayer |

Letakkan `/mainnet` atau `/devnet` sebelum setiap laluan untuk memilih rangkaian (contohnya `GET /mainnet/health`); tanpa awalan bermaksud mainnet. Satu relayer boleh melayan kedua-dua rangkaian, masing-masing dengan RPC, program dan kuncinya sendiri (tetapan `DEVNET_*` dan `MAINNET_*`).

Ralat kembali sebagai `{ "error": "…" }` dengan status 400, dalam perkataan mudah (contohnya "the vault expects order number 3, this is 2").

::: tip
Relayer rasmi berjalan di `https://relay.brainblox.world` untuk kedua-dua rangkaian. Ia juga memerhati yard dan melaksanakan mana-mana order yang tiada siapa laksanakan dalam 120 saat, pada rangkaian yang ditandatangani di dalamnya.
:::
