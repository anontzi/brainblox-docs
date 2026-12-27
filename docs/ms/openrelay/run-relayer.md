# Jalankan relayer sendiri

<p class="sub">Sesiapa boleh melaksanakan order BloxVault dan memperoleh fee-nya. Jalankan relayer daripada repo dengan wallet anda sendiri: ia memerhati yard dan menghantar setiap order yang boleh, di mainnet.</p>

## Apa yang anda peroleh dan bayar

- **Anda peroleh** fee yang tertulis dalam setiap order yang berjaya anda laksanakan: di mainnet 0.001 SOL tambah 0.1% daripada apa yang dihantar order itu (dibayar dalam USDC apabila order menghantar USDC).
- **Anda bayar** yuran transaksi Solana bagi setiap order yang dihantar, dan rent bagi mana-mana akaun yang diperlukan order tetapi tidak ditanggungnya: token account destinasi ditanggung oleh fee order, dan swap pertama melalui Pump bagi sesebuah vault turut membuat akaun kecil per pembeli Pump.
- **Yang pertama menang.** Jika orang lain melaksanakan order dahulu, order anda ditolak dalam simulasi sebelum apa-apa dihantar, jadi ia tidak menelan kos.
- **Anda tidak pernah memegang dana sesiapa.** Program menyemak tandatangan ML-DSA setiap order dan hanya membayar fee yang tertulis di dalamnya. Relayer tidak boleh mengubah order.

## Apa yang diperlukan

- Node.js 20 atau lebih baharu dan git.
- **Wallet baharu khas untuk relayer**, dengan sedikit SOL untuk yuran transaksi (0.05 SOL sudah cukup untuk bermula). Jangan sekali-kali guna wallet utama anda.
- **URL RPC mainnet** daripada penyedia RPC. RPC awam mainnet dihadkan dan bukan untuk kegunaan ini.

## Persediaan

<div class="steps">

### Dapatkan kod

```sh
git clone https://github.com/anontzi/brainblox-openrelay
cd brainblox-openrelay
npm install
```

### Buat wallet relayer

```sh
solana-keygen new -o relayer.json
```

Hantar sedikit SOL kepadanya daripada wallet lain. Simpan `relayer.json` secara peribadi: itulah kunci yang membayar yuran dan menerima apa yang anda peroleh.

### Jalankan di mainnet

```sh
MAINNET_RPC_URL=<your mainnet RPC URL> \
MAINNET_PROGRAM_ID=3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743 \
MAINNET_RELAYER_KEY=relayer.json \
MAINNET_SWAPS=1 \
WAIT=0 \
npm run relayer
```

`MAINNET_SWAPS=1` adalah wajib: setiap order mainnet daripada bunker ialah order versi 3, dan tanpanya relayer menolaknya. `WAIT=0` membuatnya melaksanakan order sebaik sahaja nampak di yard; relayer rasmi menunggu 120 saat, jadi anda sampai dahulu.

### Semak

```sh
curl http://localhost:8787/mainnet/health
```

Ia menunjukkan program, alamat relayer anda dan fee minimumnya. Setiap order yang dilaksanakan dilog sebagai `mainnet: yard order #… executed after …s: <transaction>`.

</div>

## Tetapan

| Tetapan | Fungsi |
|---|---|
| `MAINNET_RPC_URL`, `MAINNET_PROGRAM_ID` | RPC anda dan program BloxVault |
| `MAINNET_RELAYER_KEY` or `MAINNET_RELAYER_KEY_JSON` | Keypair relayer: laluan fail, atau tatasusunan JSON yang sama sebagai teks untuk hos yang hanya menerima pemboleh ubah persekitaran |
| `MAINNET_SWAPS=1` | Jalankan order versi 3, iaitu semua order mainnet daripada bunker (wajib) |
| `WAIT` | Saat order menunggu di yard sebelum relayer ini menjalankannya (lalai 120) |
| `MIN_FEE` | Lamport yang mesti dibayar order supaya relayer ini menghantarnya (lalai 10,000) |
| `PORT` | Port HTTP (lalai 8787) |
| `YARD_WATCH=0` | Matikan pemerhati yard dan hanya terima order melalui HTTP |
| `JUPITER_API_KEY` | Pilihan, untuk API Jupiter |
| `DEVNET_RPC_URL`, `DEVNET_PROGRAM_ID`, `DEVNET_RELAYER_KEY` | Turut melayan devnet dengan SOL ujian (program `eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`) |

Anda tidak perlu membuka port HTTP untuk memperoleh fee: pemerhati yard mencari order dengan sendiri. Bukanya hanya jika anda mahu aplikasi menghantar order terus ke relayer anda (lihat [Relayer rasmi](./relayer) untuk API).

::: tip Belum diaudit
BloxVault ialah build yang disahkan di mainnet, muktamad (tiada sesiapa boleh menaik tarafnya), tetapi belum diaudit. Simpan sedikit SOL sahaja dalam wallet relayer.
:::
