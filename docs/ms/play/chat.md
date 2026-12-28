# Sembang dengan AI

<p class="sub">Tekan T. AI berjalan di peranti anda sendiri, tanpa pelayan di tengah-tengah.</p>

<Fig src="/img/q404-chat.webp" caption="Sembang dengan Q404 dalam permainan: order swap, di luar talian." />

## Dalam Lite dan Core

Pemandu ialah model yang sama yang membentuk dunia, berjalan di komputer anda. Ia boleh bercakap tentang apa sahaja, tetapi model sekecil ini sering mereka-reka nama dan tarikh, jadi beberapa soalan (apa itu Brainblox, apa itu Solana, siapa pencipta Solana, Bitcoin, Ethereum dan Dogecoin) dijawab terus. Yang lain pergi ke model pada suhu rendah, dengan arahan untuk mengatakan ia tidak pasti dan bukannya meneka.

**Swap dengan bercakap:** Q404 membaca setiap mesej dahulu, di peranti anda, dalam kira-kira 10 ms. Order swap ("swap 0.2 sol to usdc", dalam apa-apa bahasa yang difahaminya) pergi ke pembantu order, yang membawa swap sehingga deposit. Yang lain pergi ke model bahasa.

## Dalam mod Q404

Sembang ini ialah pembantu order. Ia membaca order seperti `swp 0.5 solna to usdc`, bertanya apa yang kurang, dan membuka [borang swap Vault](../bunker/vault#swap) dengan order yang sudah diisi. Di situ anda menyemak harga, menandatangan luar talian dengan PIN dan menghantar order ke yard.
