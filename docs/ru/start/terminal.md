# Игра из терминала

<p class="sub">Одна команда запускает игру с Q404 Spark на вашем компьютере, в macOS или Linux.</p>

<div class="steps">

### Запустите команду

```sh
curl -fsSL https://brainblox.world/play.sh | bash
```

Нужен Node.js 20 или новее. Игра ставится в `~/brainblox` и открывается на `http://localhost:8000`.

### Выключите интернет
Перед началом игра просит перейти в офлайн, как и в браузере.

### Используйте тот же ключ
У терминальной версии своё хранилище, поэтому сначала ключа нет. Нажмите **I have 24 words** и введите слова вашего ключа. См. [Один ключ везде](../key/same-key).

</div>

## Или запустите открытую модель

Core и Lite работают через llama.cpp (на Mac скрипт ставит его через Homebrew). Модель скачивается один раз.

```sh
curl -fsSL https://brainblox.world/play-llm.sh | bash            # Core: Qwen3.5-0.8B, 533 MB
curl -fsSL https://brainblox.world/play-llm.sh | bash -s lite    # Lite: SmolLM2-135M, 105 MB
```
