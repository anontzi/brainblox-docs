# PIN

<p class="sub">Kunci anda dikunci pada setiap peranti dengan PIN 6 digit. Untuk kembali, hanya PIN diperlukan.</p>

## Bagaimana ia disimpan

Seed kunci hanya disimpan dalam bentuk tersulit: AES-GCM di bawah kunci yang diterbitkan daripada PIN anda dengan PBKDF2-SHA256 (310,000 pusingan, salt rawak). 24 perkataan anda ialah sandaran untuk peranti baharu atau PIN yang terlupa.

## Bila ia diminta

- Semasa **log masuk** pada peranti ini.
- Untuk **setiap tandatangan DeFi**, walaupun sudah log masuk: hari ini itu bermaksud menandatangani order swap, dalam permainan dan di halaman bunker.
- Menyegerakkan XP **tidak** memintanya.

<Fig src="/img/pin-sign.webp" caption="Menandatangani order swap meminta PIN anda sekali lagi." />

## PIN salah

PIN yang salah tidak menandatangani apa-apa. Selepas 5 PIN salah, ada masa menunggu yang berganda dengan setiap kesilapan seterusnya. Terlupa? Log masuk dengan 24 perkataan anda dan pilih PIN baharu.

Setiap tempat yang anda gunakan (pelayar, versi terminal, app bunker) mempunyai PIN sendiri. Ia boleh sama atau berbeza: kunci datang daripada 24 perkataan, bukan PIN.
