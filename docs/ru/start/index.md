# Что такое Brainblox

<p class="sub">Игра, где каждый блок — один байт настоящего ИИ, хранящегося в Solana и подписанного постквантовой подписью. Игра и ИИ работают на вашем компьютере, при желании без интернета.</p>

<Fig src="/img/landing.webp" caption="brainblox.world" />

## Идея

Brainblox разрезает файл модели ИИ (GGUF) на части и кладёт каждую часть в Solana, подписав её **ML-DSA-44** — постквантовой подписью, стандартизированной NIST (FIPS 204). В игре эта модель становится миром, где **один блок = один байт**. Одна и та же модель всегда строит один и тот же мир.

Чат работает на вашем устройстве: игра загружает Q404 Spark, проверяет отпечаток и просит выключить интернет.

## Что лежит on-chain

| | Где | Что |
|---|---|---|
| **Q404 Spark** | Solana mainnet | Наша чат-модель на 20 МБ, 28 928 частей и [манифест](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq), работает в игре и бункере |
| **Brainblox Q404-0.1** | Solana mainnet | Наша собственная модель на 3,8 МБ, 5 218 memo-транзакций и manifest, подписанный нашим ключом ML-DSA-44 |
| **Lite** (SmolLM2-135M) | Solana Edgenet | 105,5 МБ в 25 746 частях |
| **Core** (Qwen3.5-0.8B) | Solana Edgenet | 533 МБ в 130 010 частях |
| **Core в devnet** | Solana devnet | Все 380 370 частей загружены; каждая отклоняется on-chain, если подпись ML-DSA-44 неверна |

Подробнее в [Три мозга](./brains) и [On-chain доказательства](../developers/on-chain).

## Что можно сделать

<div class="cards">
  <a class="card" href="./browser"><span class="ico">🌐</span><b>Играть в браузере</b><span class="d">Без установки. Spark загружается, и вы играете.</span></a>
  <a class="card" href="./terminal"><span class="ico">💻</span><b>Играть из терминала</b><span class="d">Одна команда, полная модель на вашем компьютере.</span></a>
  <a class="card" href="../bunker/"><span class="ico">🏚️</span><b>Swap из bunker</b><span class="d">Order, подписанные офлайн вашим ключом ML-DSA.</span></a>
  <a class="card" href="../openrelay/"><span class="ico">🔐</span><b>Vault open relay</b><span class="d">В devnet: vault, который двигает только ваш ключ.</span></a>
</div>

::: info Тестовые сети
Edgenet и devnet — тестовые сети Solana, их могут сбросить. Q404-0.1 находится в mainnet.
:::
