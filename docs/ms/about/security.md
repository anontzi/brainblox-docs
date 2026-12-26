# Keselamatan

<p class="sub">Apa yang melindungi kunci dan dana anda, dan apa yang belum wujud.</p>

## Kunci anda

- Kunci ML-DSA-44 anda dibuat dalam pelayar anda dan tidak pernah meninggalkannya. Tiada apa disimpan ke pelayan.
- Pada setiap peranti, ia hanya disimpan dalam bentuk tersulit dengan PIN anda (AES-GCM, PBKDF2-SHA256, 310,000 pusingan). Lihat [PIN](../key/pin).
- 24 perkataan anda ialah satu-satunya sandaran. Ia bukan frasa wallet Solana: jangan sekali-kali masukkan ke dalam wallet.

## Swap

Permainan mahupun relayer swap tidak pernah memegang syiling anda. Order ditandatangani di luar talian dengan PIN anda dan setiap medan ditunjukkan sebelum anda menandatangani.

## Open relay

- **Belum diaudit.** Satu order mengambil paling banyak 1 SOL; simpan paling banyak 1 SOL dalam vault. Lihat [Had dan keselamatan](../openrelay/limits).
- Hanya kunci ML-DSA anda boleh menggerakkan vault; penghantar order tidak boleh mengubahnya.

## Rangkaian ujian

Edgenet dan devnet ialah rangkaian ujian Solana dan boleh ditetapkan semula. Q404-0.1 berada di mainnet.

## Laporkan masalah

Buka issue tanpa butirannya dan minta cara peribadi untuk menghantarnya, atau hubungi [@brainbloxsol](https://x.com/brainbloxsol) di X. Setiap program juga menerbitkan security.txt.
