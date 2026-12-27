# Свой relayer

<p class="sub">Любой может исполнять order BloxVault и получать их fee. Запустите relayer из репозитория со своим wallet: он следит за yard и отправляет каждый order, какой может, в mainnet.</p>

## Что вы получаете и что платите

- **Вы получаете** fee, записанный в каждом исполненном вами order: в mainnet 0,001 SOL плюс 0,1% от суммы order (в USDC, если order отправляет USDC).
- **Вы платите** комиссию Solana за каждую отправленную транзакцию и rent аккаунтов, которые нужны order, но не покрыты им: token account получателя покрывается fee order, а первый swap через Pump для vault также создаёт небольшой аккаунт покупателя Pump.
- **Кто первый, тот и получил.** Если кто-то исполнит order раньше, ваш будет отклонён ещё на симуляции, до отправки, и ничего не будет стоить.
- **Вы никогда не держите чужих средств.** Программа проверяет подпись ML-DSA каждого order и платит вам только записанный в нём fee. Relayer не может изменить order.

## Что нужно

- Node.js 20 или новее и git.
- **Новый wallet только для relayer** с небольшим количеством SOL на комиссии (для начала хватит 0,05 SOL). Никогда не используйте основной wallet.
- **URL RPC mainnet** от RPC-провайдера. Публичный RPC mainnet ограничен и для этого не предназначен.

## Настройка

<div class="steps">

### Скачайте код

```sh
git clone https://github.com/anontzi/brainblox-openrelay
cd brainblox-openrelay
npm install
```

### Создайте wallet для relayer

```sh
solana-keygen new -o relayer.json
```

Отправьте на него немного SOL с другого wallet. Храните `relayer.json` в секрете: это ключ, который платит комиссии и получает заработанное.

### Запустите в mainnet

```sh
MAINNET_RPC_URL=<your mainnet RPC URL> \
MAINNET_PROGRAM_ID=3Uf6QVa2hbpDzVLyTTcvVvw7HiXgga1PGhz1owVCa743 \
MAINNET_RELAYER_KEY=relayer.json \
MAINNET_SWAPS=1 \
WAIT=0 \
npm run relayer
```

`MAINNET_SWAPS=1` обязателен: каждый order mainnet из бункера — это order версии 3, и без этой настройки relayer их отклоняет. `WAIT=0` заставляет исполнять order сразу, как только он появился в yard; официальный relayer ждёт 120 секунд, так что вы успеете первым.

### Проверьте

```sh
curl http://localhost:8787/mainnet/health
```

Покажет программу, адрес вашего relayer и его минимальный fee. Каждый исполненный order пишется в лог как `mainnet: yard order #… executed after …s: <transaction>`.

</div>

## Настройки

| Настройка | Что делает |
|---|---|
| `MAINNET_RPC_URL`, `MAINNET_PROGRAM_ID` | Ваш RPC и программа BloxVault |
| `MAINNET_RELAYER_KEY` or `MAINNET_RELAYER_KEY_JSON` | Keypair relayer: путь к файлу или тот же JSON-массив текстом для хостингов, где есть только переменные окружения |
| `MAINNET_SWAPS=1` | Исполнять order версии 3 — а это все order mainnet из бункера (обязательно) |
| `WAIT` | Сколько секунд order ждёт в yard, прежде чем этот relayer его исполнит (по умолчанию 120) |
| `MIN_FEE` | Сколько lamport должен платить order, чтобы этот relayer его отправил (по умолчанию 10 000) |
| `PORT` | HTTP-порт (по умолчанию 8787) |
| `YARD_WATCH=0` | Отключить слежение за yard и принимать order только по HTTP |
| `JUPITER_API_KEY` | Необязательно, для API Jupiter |
| `DEVNET_RPC_URL`, `DEVNET_PROGRAM_ID`, `DEVNET_RELAYER_KEY` | Обслуживать также devnet с тестовыми SOL (программа `eyr2uY8wPpvnEhGXC8knQF67HUWJgN1jJwNhM1s7kdm`) |

Чтобы зарабатывать, открывать HTTP-порт не нужно: relayer сам находит order в yard. Открывайте его, только если хотите, чтобы приложения отправляли order прямо вашему relayer (API описан на странице [Официальный relayer](./relayer)).

::: tip Без аудита
BloxVault — проверенная сборка в mainnet, окончательная (обновить её не может никто), но аудита ещё не было. Держите на wallet relayer совсем немного SOL.
:::
