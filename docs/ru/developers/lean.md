# Lean checks

<p class="sub">Дайте ссылку на GitHub, и ваш компьютер проверит код: каждое доказательство Lean 4 — самим Lean, каждый проект на Rust — через cargo. Затем небольшой ИИ объяснит ошибки простыми словами.</p>

<Fig src="/img/check-ok.webp" caption="Проверка репозитория: сначала загрузки, затем проверки идут офлайн." />

## Запуск

```sh
git clone https://github.com/anontzi/brainblox-lean && cd brainblox-lean
node check.mjs https://github.com/owner/repo
```

| Опция | Что делает |
|---|---|
| `--install` | сначала устанавливает Lean (elan) или Rust (rustup), если их нет |
| `VERBOSE=1` | также печатает вывод сборки |
| `CHECK_TIMEOUT_MIN=180` | сборка останавливается через 90 минут, если не изменить это значение |

Код выхода — 0, когда все проекты прошли.

## Интернет

Ничего не скачивается, пока вы не запустите проверку, и тогда — только то, что нужно этому репозиторию: клон и, в первый раз, его версия Lean, пакеты Lean (кэш Mathlib в первый раз около 5 ГБ) и crate Rust. Эти загрузки идут первыми, затем инструмент сообщает, что интернет можно выключить, и проверки и ИИ работают офлайн.

## Что значит результат

| Строка | Значение |
|---|---|
| `✓ proofs: every proof checked by Lean (12 theorems)` | `lake build` прошёл без `sorry` |
| `⚠ proofs: builds, but 2 proofs are left as sorry` | собирается, но часть доказательств не завершена |
| `✓ tool: compiles (Rust)` | `cargo check` прошёл |
| `✗ proofs: 3 errors` | дальше ошибки с файлом, строкой и сообщением самого Lean |
| `– tool: skipped, Rust (rustup) is not installed` | нет нужного инструмента |
| `– program: skipped, a Solana program` | on-chain программа, собирается через `cargo build-sbf`, если установлен Solana CLI |
| `✗ tool: needs a newer Rust` | зависимости нужен более новый Rust (`--install` запускает `rustup update`) |

::: tip Вердикт выносит не ИИ
Прошло или нет — решают Lean и cargo. ИИ только объясняет ошибки и, будучи маленькой моделью, может ошибаться.
:::

::: warning Проверяйте только доверенные репозитории
Сборка проекта запускает его собственные шаги сборки (`lakefile.lean`, `build.rs`, макросы) на вашем компьютере.
:::

## Пример: наши правила наград, доказанные

В репозитории есть `examples/brainblox-rewards`: распределение наград, доказанное в Lean (9 теорем), например что пополнение никогда не выплачивает больше пула. Workflow GitHub Actions проверяет доказательства Lean, проверщик на Rust и тесты инструмента при каждом push.

Исходники: [github.com/anontzi/brainblox-lean](https://github.com/anontzi/brainblox-lean)
