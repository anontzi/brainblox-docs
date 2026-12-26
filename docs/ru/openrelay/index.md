# Как работает open relay

<p class="sub">Vault, который может двигать только ваш ключ ML-DSA, и order, которые может отправить кто угодно. Никакого сервера, которому нужно доверять. Уже работает в Solana mainnet: откройте <a href="https://brainblox.world/bunker">brainblox.world/bunker</a> и нажмите Vault (<a href="/ru/bunker/vault">пошаговое руководство</a>). Выберите Devnet в меню Network, чтобы попробовать с тестовыми SOL.</p>

<span class="pill live">Работает в mainnet</span> <span class="pill devnet">Devnet для тестов</span>

<Fig src="/img/openrelay-flow.webp" caption="Весь процесс: один раз создайте vault, подписывайте каждый order офлайн, отправляйте любым способом, а программа проверит всё." />

## Коротко

- **Ваш vault слушается одного ключа**: вашего ключа ML-DSA-44, закреплённого при создании vault. Никто другой не может двигать ваши средства: ни мы, ни relayer, ни тот, кто отправляет вашу транзакцию.
- **Вы подписываете order офлайн.** Order указывает, сколько и куда отправить, fee для отправителя, номер order и срок действия.
- **Отправить может кто угодно.** Наш relayer для быстрой доставки или yard open relay, где любой может исполнить его своим wallet и получить fee.
- **Программа проверяет всё**, прежде чем сдвинется хоть один SOL, и отклоняет order, который изменён, уже использован, просрочен или сделан для другого vault, программы или сети.

## Зачем

Подписанному order всё равно нужен кто-то, кто положит его on-chain и заплатит Ed25519-комиссию Solana за транзакцию. Обычно это решают одним сервером компании. С open relay:

- нет сервера, которому нужно доверять: если наш упадёт, ваш order всё равно может отправить кто угодно
- никто не может заблокировать ваш order, потому что исполнить его может любой
- relayer не может жульничать: один изменённый байт ломает подпись
- исполнители получают небольшой fee за работу

Нативные подписи ML-DSA в Solana (SIMD-0759) работают в Edgenet и ожидаются в mainnet в феврале 2027 года. До тех пор ключ ML-DSA двигает средства в devnet и mainnet именно так.

## Статус

| | |
|---|---|
| Программа в devnet | [`eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`](https://explorer.solana.com/address/eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm?cluster=devnet), IDL и security.txt опубликованы |
| SDK, relayer, yard, страница open relay | Готовы, проверены от начала до конца в devnet и Edgenet |
| Тесты | 23, каждый обман отклонён |
| UI на странице bunker | Работает в mainnet и devnet ([руководство](/ru/bunker/vault)); в игре — следующим |
| Mainnet | Запущено, проверенная программа [`3Uf6QVa2…`](https://solscan.io/account/3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743): каждый ордер сжигает 69 $BBLX и платит исполнителю 0,001 SOL плюс 0,1% |
| Аудит | Без аудита: один order — не больше 1 SOL или 100 USDC |

Исходники: [github.com/anontzi/brainblox-openrelay](https://github.com/anontzi/brainblox-openrelay)
