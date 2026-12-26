# Assistant

<p class="sub">Sembang untuk order swap. Sebutnya dengan perkataan anda sendiri; Brainblox Q404-0.1 membacanya di peranti anda, dengan internet dimatikan.</p>

## Bagaimana ia membaca anda

Taip order seperti `swap 0.2 SOL to USDC` atau `swap 50 USDC to ETH on Base`, atau ayat bebas seperti `turn half a sol into usdc`. Q404 juga tahu apabila mesej meminta bantuan, order, set semula atau senarai token. Arahan yang ditaip juga berfungsi, dan `help` menyenaraikan semuanya: `swap`, `refund`, `recipient`, `amount`, `flip`, `show`, `clear`, `tokens`.

Q404 hanya mencadangkan: bacaannya melalui parser ketat yang sama seperti arahan yang ditaip, dan pembantu menunjukkan "I read that as: …" serta bertanya apa yang kurang (penerima dan alamat bayaran balik).

## Seluruh swap dalam sembang

<div class="steps">

### Order sedia
Sebaik order lengkap, sembang menunjukkan **Sign with ML-DSA**.

<Fig src="/img/chat-1-ready.webp" caption="Order sedia dalam sembang." />

### Tandatangan di luar talian
Tandatangan dengan PIN anda semasa internet dimatikan.

<Fig src="/img/chat-2-signed.webp" caption="Ditandatangani dengan ML-DSA." />

### Segerak dan deposit
Hidupkan internet: order disegerakkan sebagai memo di Solana Edgenet dan anda mendapat alamat deposit dengan kod QR.

<Fig src="/img/chat-3-deposit.webp" caption="Alamat deposit dengan kod QR." />

### Luar talian semula
Sebaik deposit dilihat, sembang meminta anda mematikan internet sementara 1Click menghantar.

<Fig src="/img/chat-4-seen.webp" caption="Deposit dilihat: anda boleh pergi ke luar talian." />

</div>

Pembantu mematuhi peraturan internet dan mengingatkan anda sehingga anda melakukannya. Order yang ditandatangani sebelum ini dan belum disegerakkan akan disambung apabila anda membuka sembang.
