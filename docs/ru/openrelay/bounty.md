# Bounty

<p class="sub">10 SOL в Solana mainnet тому, кто выведет их из vault без нашей подписи ML-DSA-44. Открыт сейчас, срока окончания нет.</p>

## Задача

Каждому order BloxVault v2 нужны две подписи: wallet владельца (Ed25519) и ключа ML-DSA-44. Для bounty мы пополнили vault и **опубликовали приватный ключ wallet владельца**, так что им может подписать что угодно любой. Ключ ML-DSA-44 остаётся у нас. Если вы выведете SOL из vault без этой подписи, SOL ваши. Вопрос: достаточно ли утёкшего или взломанного ключа wallet, чтобы забрать средства? Не должно быть достаточно.

| | |
|---|---|
| Программа | [`B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK`](https://solscan.io/account/B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK) |
| Vault | [`481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C`](https://solscan.io/account/481vf6LCjy6oDCijytGQ38pqGxH6wAWxkVtLAxUQ7y3C) |
| Wallet владельца (публичный ключ) | `WcRXhMLwqH4tmvGCPmtzHXVVU2YyFmVdqySaiLimehY` |
| Приз | 10 SOL, и сумма продолжает расти со временем, пока её никто не забрал |

## TAO vault

Второй bounty vault, для TAO, работает на той же программе: [`3YeJhEvd…5ZDTD`](https://solscan.io/account/3YeJhEvdknfY1fhVaQNQTAjmvs94EfvPGDmgxsT5ZDTD). Ключ его wallet-владельца тоже опубликован на [странице bounty](https://brainblox.world/bounty).

## Окончательно и проверяемо

Upgrade authority программы отозвана, поэтому никто, включая нас, не может её изменить. Проверьте сами командой `node sdk/immutable.mjs B1CSGUVFDyKT6guzH5MbcDFk8bVv2PLmW8dHxtsxJJVK`: она читает данные из сети и завершается ошибкой, пока кто-то ещё может заменить программу. Сборка проверена по публичному исходному коду.

## Правила

- Засчитывается любой способ, который работает on-chain, если он использует только программу, Solana и опубликованный ключ wallet. Добыть наш ключ ML-DSA-44 с наших машин не считается.
- Первая транзакция, которая выведет SOL из vault без нашей подписи ML-DSA-44, получает то, что вывела.
- Пожалуйста, потом расскажите, как вы это сделали, в issue репозитория, чтобы исправление получили все.
- О багах, которые не двигают средства, но что-то ломают, тоже можно сообщать в issues.

## Что доказано, а что нет

Правила vault смоделированы в Lean 4 в виде 8 теорем, а настоящий код покрыт 70 тестами. Файл Lean доказывает модель правил, а не программу на Rust и не математику подписей. Сторонний аудит программы не проводился.

## Попробовать

Откройте [страницу bounty](https://brainblox.world/bounty): импортируйте опубликованный ключ wallet, добавьте свой ключ ML-DSA-44 и попробуйте вывести деньги. Симуляция бесплатна; отправка идёт on-chain, её оплачивает ваш wallet или, за 0,0001 SOL, relayer Brainblox. Код, формат order и тесты лежат на [GitHub](https://github.com/anontzi/bloxvault-bounty).
