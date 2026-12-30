# Мозги

<p class="sub">Игрой управляет наша собственная чат-модель. Ещё три модели хранятся в Solana.</p>

## Q404 Spark

Наша собственная модель, обученная Brainblox с нуля: 10,4 млн параметров, файл 20 МБ, обычный JavaScript в браузере. Отвечает на вопросы о Brainblox, знает известных людей из крипты, говорит, когда чего-то не знает, и читает swap-ордера. Только английский. Она очень маленькая: может ошибаться, а опечатки могут сбить её с толку. **В Solana mainnet**: 28 928 частей и [манифест](https://solscan.io/tx/4DBidzepqGgMdAo9KCSnyTz3a32T6oXzKRNikyQCPNecj9nG1n4iwQm83QaqkjH6y9MHF522hJUjj4gS8JQ6Jfoq).

Её используют игра в браузере и терминале, а также Assistant в бункере.

Запустить отдельно: [Ollama](https://ollama.com/brainblox/q404-spark) · [Hugging Face](https://huggingface.co/brainblox/q404-spark) · [npm](https://www.npmjs.com/package/q404-spark)

```
ollama run brainblox/q404-spark
npx q404-spark "What is Brainblox?"
```

## Brainblox Q404-0.1 <span class="pill live">mainnet</span>

Наша модель, которая только читает swap-ордера: 3,8 МБ, в Solana mainnet в 5 218 memo-транзакциях, манифест подписан ML-DSA-44. Это запасной вариант для ордеров, которые Spark не прочитал; есть также на [npm и Hugging Face](../developers/q404).

## Открытые модели в Solana

- **Lite** <span class="pill">Edgenet</span>: SmolLM2-135M, 105,5 МБ в 25 746 частях на Edgenet. Это же [карта Minecraft](../developers/minecraft).
- **Core** <span class="pill">Edgenet</span> <span class="pill devnet">devnet</span>: Qwen3.5-0.8B, 533 МБ в 130 010 частях на Edgenet и на devnet, где наша программа проверяет подпись ML-DSA-44 каждой части.

Обе запускаются из [терминала](./terminal).
